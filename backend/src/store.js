import { z } from "zod";
import {
  db,
  tx,
  admin,
  auth,
  log,
  entry,
  amount,
  required,
  email,
  check,
  settings,
  issue,
  access,
  owner,
} from "./core.js";
import { verify } from "./auth.js";

export async function reserved(d, id) {
  return (
    (
      await d.line.aggregate({
        _sum: { qty: true },
        where: {
          productId: id,
          hold: {
            OR: [
              { status: "Held", expires: { gt: new Date() } },
              { status: "Review" },
            ],
          },
        },
      })
    )._sum.qty || 0
  );
}
const product = z.object({
  name: required,
  categoryId: required,
  kind: required,
  short: required,
  description: required,
  price: amount,
  sale: amount.nullable(),
  stock: z.coerce.number().int().min(0),
  details: z.record(z.string(), z.unknown()),
  images: z.array(required).min(1),
  published: z.boolean(),
  featured: z.boolean(),
  archived: z.boolean(),
});
export function store(a) {
  a.get("/api/store", async (r, res) => {
    const products = await db.product.findMany({
      where: r.user?.admin
        ? {}
        : { published: true, archived: false, category: { active: true } },
      orderBy: { created: "desc" },
    });
    const groups = await db.line.groupBy({
      by: ["productId"],
      _sum: { qty: true },
      where: {
        hold: {
          OR: [
            { status: "Held", expires: { gt: new Date() } },
            { status: "Review" },
          ],
        },
      },
    });
    const sold = await db.line.groupBy({
      by: ["productId"],
      _sum: { qty: true },
      where: { hold: { status: "Sold" } },
    });
    const cfg = await settings(db);
    const reviews = await db.entry.findMany({
      where: { kind: "Review", data: { path: ["approved"], equals: true } },
      select: { subject: true, data: true, id: true },
    });
    res.json({
      products: products.map((p) => ({
        ...p,
        available:
          p.stock - (groups.find((g) => g.productId === p.id)?._sum.qty || 0),
        sold: sold.find((g) => g.productId === p.id)?._sum.qty || 0,
      })),
      reviews,
      categories: await db.category.findMany({ orderBy: { rank: "asc" } }),
      cfg: r.user?.admin
        ? cfg
        : { ...cfg, accounts: undefined, coupons: undefined },
      demo: process.env.LIVE !== "true",
    });
  });
  a.post("/api/admin/site", admin, async (r, res) => {
    const { password, otp, value } = r.body;
    check(value && typeof value === "object" && !Array.isArray(value));
    const old = await settings(db);
    if (JSON.stringify(value.accounts) !== JSON.stringify(old.accounts))
      await verify(r.user, password, otp);
    for (const k of ["coupons", "zones", "accounts"])
      if (value[k]) check(Array.isArray(value[k]));
    const strings = [
      "logo",
      "banner",
      "heading",
      "description",
      "announcement",
      "contact",
      "social",
      "whatsapp",
      "about",
      "terms",
      "faq",
      "policy",
      "privacy",
      "returns",
      "shipping",
    ];
    for (const name of strings)
      if (value[name] != null) check(typeof value[name] === "string");
    if (value.accounts)
      z.array(
        z.object({
          title: required,
          method: z.enum(["JazzCash", "Easypaisa", "Bank transfer"]),
          number: required,
        }),
      ).parse(value.accounts);
    if (value.zones)
      z.array(z.object({ fee: z.coerce.number().int().min(0) })).parse(
        value.zones,
      );
    if (value.coupons)
      z.array(z.object({ code: required })).parse(value.coupons);
    await db.setting.upsert({
      where: { key: "site" },
      create: { key: "site", value },
      update: { value },
    });
    await log(db, r, "Settings updated", "site");
    res.json({});
  });
  a.post("/api/admin/catalog/:type", admin, async (r, res) => {
    const t = r.params.type;
    check(["category", "product"].includes(t));
    const { id, remove } = r.body;
    await tx(async (d) => {
      if (remove) await d[t].delete({ where: { id } });
      else {
        const data =
          t === "product"
            ? product.parse(r.body)
            : z
                .object({
                  name: required,
                  parent: z.string().nullable().optional(),
                  rank: z.coerce.number().int(),
                  active: z.boolean(),
                  cover: z.string().optional(),
                })
                .parse(r.body);
        if (t === "product") {
          check(
            !data.sale || data.sale < data.price,
            "Sale price must be lower",
          );
          check(
            data.kind !== "Original" || data.stock <= 1,
            "An original has at most one unit",
          );
          if (id)
            check(data.stock >= (await reserved(d, id)), "Stock is reserved");
        }
        const result = id
          ? await d[t].update({ where: { id }, data })
          : await d[t].create({ data });
        await log(d, r, t + " saved", result.id, { stock: data.stock });
      }
      if (remove) await log(d, r, t + " removed", id);
    });
    res.json({});
  });
  a.post("/api/requests", async (r, res) => {
    const b = z
      .object({
        name: required,
        email,
        phone: required,
        category: required,
        description: required,
        quantity: amount,
        files: z.array(required).max(5).default([]),
      })
      .passthrough()
      .parse(r.body);
    check(!(await settings(db)).pause, "Custom orders are paused");
    check(
      (await db.upload.count({
        where: {
          id: { in: b.files },
          valid: true,
          purpose: "reference",
          owner: r.owner,
        },
      })) === b.files.length,
    );
    const item = await db.commission.create({
      data: { owner: r.owner, email: b.email, userId: r.user?.id, details: b },
    });
    await issue(
      db,
      "quote",
      item.id,
      b.email,
      "Your custom request was received.",
      "request/" + item.id,
    );
    res.json(item);
  });
  a.all("/api/request/:id", async (r, res) => {
    const id = r.params.id;
    const result = await tx(async (d) => {
      const q = await d.commission.findUnique({
        where: { id },
        include: { quotes: { orderBy: { created: "desc" } } },
      });
      check(q, "Unknown request", 404);
      if (!(await access(r, "quote", id))) owner(r, q);
      if (r.method === "GET")
        return {
          ...q,
          messages: await d.entry.findMany({
            where: { subject: id, kind: "Message" },
            orderBy: { created: "asc" },
          }),
        };
      check(r.method === "POST");
      if (r.body.action !== "Message")
        check(!["Purchased", "In production"].includes(q.status));
      const { action, text, price, days, specs, expires, quoteId } = r.body;
      let status = q.status;
      if (action === "Message")
        await entry(d, "Message", id, r.owner, {
          text: required.parse(text),
          admin: !!r.user?.admin,
        });
      else {
        check(
          !(await d.hold.count({
            where: {
              quote: { requestId: id },
              OR: [
                { status: { in: ["Review", "Sold"] } },
                { status: "Held", expires: { gt: new Date() } },
              ],
            },
          })),
          "This quotation is already in checkout",
        );
        if (r.user?.admin) {
          check(["Quote", "Decline", "Discuss"].includes(action));
          await d.quote.updateMany({
            where: { requestId: id },
            data: { status: "Superseded" },
          });
          if (action === "Quote") {
            check(new Date(expires) > new Date(), "Choose a future expiry");
            await d.quote.create({
              data: {
                requestId: id,
                specs: required.parse(specs),
                price: amount.parse(price),
                days: amount.parse(days),
                expires: new Date(expires),
              },
            });
          }
          status =
            action === "Quote"
              ? "Quotation sent"
              : action === "Decline"
                ? "Declined"
                : "Under discussion";
        } else {
          check(
            ["Accepted", "Revision requested", "Declined"].includes(action),
          );
          const last = q.quotes[0];
          check(
            last &&
              last.id === quoteId &&
              last.status === "Sent" &&
              last.expires > new Date(),
            "Quotation unavailable",
          );
          await d.quote.update({
            where: { id: quoteId },
            data: { status: action },
          });
          status = action;
        }
        await d.commission.update({ where: { id }, data: { status } });
      }
      await issue(
        d,
        "quote",
        id,
        q.email,
        "Custom request update • " + action,
        "request/" + id,
      );
      return {};
    });
    res.json(result);
  });
  a.post("/api/feedback", async (r, res) => {
    const { kind, subject, image, text, rating } = r.body;
    check(["Review", "Support", "Newsletter", "Unsubscribe"].includes(kind));
    if (image)
      check(
        await db.upload.count({
          where: {
            id: image,
            owner: r.owner,
            purpose: kind === "Review" ? "review" : "support",
          },
        }),
      );
    if (kind === "Review") {
      check(
        r.user &&
          (await db.order.count({
            where: {
              userId: r.user.id,
              status: "Delivered",
              hold: { lines: { some: { productId: subject } } },
            },
          })),
        "Only verified buyers can review",
      );
      check(
        !(await db.entry.count({ where: { kind, subject, actor: r.owner } })),
        "Already reviewed",
      );
      await entry(db, kind, subject, r.owner, {
        rating: z.coerce.number().int().min(1).max(5).parse(rating),
        text: required.parse(text),
        image,
        approved: false,
      });
    } else {
      const address = email.parse(r.body.email);
      if (kind === "Unsubscribe")
        await db.entry.deleteMany({
          where: { kind: "Newsletter", subject: address, actor: r.owner },
        });
      else
        await entry(db, kind, address, r.owner, {
          text: kind === "Support" ? required.parse(text) : "",
          image,
        });
    }
    res.json({});
  });
  a.get("/api/account", auth, async (r, res) => {
    const userId = r.user.id;
    res.json({
      orders: await db.order.findMany({
        where: { userId, deleted: null },
        include: {
          hold: { include: { lines: true } },
          payments: { select: { method: true, status: true, reference: true } },
        },
      }),
      requests: await db.commission.findMany({ where: { userId } }),
      updates: await db.entry.findMany({
        where: { actor: userId, kind: "Update" },
        orderBy: { created: "desc" },
      }),
    });
  });
  a.post("/api/admin/customer/:id", admin, async (r, res) => {
    await db.user.updateMany({
      where: { id: r.params.id, admin: false },
      data: { suspended: !!r.body.suspended },
    });
    await db.session.deleteMany({ where: { userId: r.params.id } });
    await log(db, r, "Account access changed", r.params.id);
    res.json({});
  });
  a.post("/api/admin/review/:id", admin, async (r, res) => {
    const e = await db.entry.findUnique({ where: { id: r.params.id } });
    check(e?.kind === "Review");
    await db.entry.update({
      where: { id: e.id },
      data: {
        data: {
          ...e.data,
          approved: !!r.body.approved,
          reply: r.body.reply || "",
        },
      },
    });
    res.json({});
  });
}
