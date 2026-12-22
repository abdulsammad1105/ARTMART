import { z } from "zod";
import {
  db,
  tx,
  admin,
  check,
  entry,
  required,
  email,
  settings,
  live,
  access,
  owner,
  log,
  orderInclude,
  notify,
  issue,
} from "./core.js";
import { reserved } from "./store.js";
const demo = [
  {
    method: "Easypaisa",
    title: "Demo only • do not transfer",
    number: "TEST-ONLY",
  },
  { method: "JazzCash", title: "Test wallet", number: "TEST-ONLY" },
  { method: "Bank transfer", title: "Test bank", number: "TEST-ONLY" },
];
const accounts = (cfg) =>
  live
    ? (cfg.accounts || []).filter((a) => a.number && a.method && a.title)
    : demo;
const held = (h) => h.status === "Held" && h.expires > new Date();
const match = (x, v) => String(x || "").toLowerCase() === v.toLowerCase();
const info = {
  lines: true,
  order: { select: { id: true, status: true, number: true } },
};
async function reserve(d, r) {
  const delivery = z
    .object({
      name: required,
      email,
      phone: required,
      city: required,
      province: required,
      address: required,
      postal: required,
    })
    .passthrough()
    .parse(r.body.delivery);
  const cfg = await settings(d);
  check(!cfg.maintenance, "Checkout paused");
  const zone =
    (cfg.zones || []).find((z) => match(z.city, delivery.city)) ||
    (cfg.zones || []).find((z) => match(z.province, delivery.province)) ||
    (cfg.zones || []).find((z) => z.national) ||
    (!live ? { fee: 250 } : null);
  check(zone && !zone.blocked, "Delivery unavailable");
  check(accounts(cfg).length, "Payment setup incomplete");
  const lines = [],
    quoteId = r.body.quoteId || null;
  let expires = new Date(Date.now() + 1800000);
  if (quoteId) {
    const q = await d.quote.findUnique({
      where: { id: quoteId },
      include: { request: true },
    });
    check(
      q && q.status === "Accepted" && q.expires > new Date(),
      "Quote unavailable",
    );
    if (!(await access(r, "quote", q.requestId))) owner(r, q.request);
    check(
      !(await d.hold.count({
        where: {
          quoteId,
          OR: [
            { status: { in: ["Review", "Sold"] } },
            { status: "Held", expires: { gt: new Date() } },
          ],
        },
      })),
      "Already reserved",
    );
    lines.push({
      name: "Custom commission",
      qty: 1,
      price: q.price,
      variant: q.specs,
    });
  } else {
    const items = z
      .array(
        z.object({
          id: required,
          qty: z.number().int().min(1).max(100),
          variant: z.string().max(200).default(""),
        }),
      )
      .min(1)
      .max(60)
      .parse(r.body.items);
    for (const item of items) {
      const p = await d.product.findFirst({
        where: {
          id: item.id,
          published: true,
          archived: false,
          category: { active: true },
        },
      });
      check(p && p.kind !== "Custom", "Product unavailable");
      const count = items
        .filter((i) => i.id === p.id)
        .reduce((a, i) => a + i.qty, 0);
      check(
        p.stock - (await reserved(d, p.id)) >= count,
        p.name + " is reserved or unavailable",
        409,
      );
      if (p.details.variants)
        check(
          p.details.variants
            .split(",")
            .map((x) => x.trim())
            .includes(item.variant),
          "Choose an available option",
        );
      lines.push({
        productId: p.id,
        name: p.name,
        qty: item.qty,
        variant: item.variant,
        price: p.sale || p.price,
      });
    }
  }
  const subtotal = lines.reduce((v, i) => v + i.qty * i.price, 0);
  const coupon = r.body.coupon?.trim().toUpperCase() || null;
  let discount = 0;
  if (coupon) {
    const c = (cfg.coupons || []).find(
      (c) => match(c.code, coupon) && !c.disabled,
    );
    check(
      c &&
        subtotal >= Number(c.min || 0) &&
        (!c.expires || new Date(c.expires) > new Date()),
      "Invalid or expired coupon",
    );
    if (c.limit)
      check(
        (await d.hold.count({
          where: {
            coupon,
            OR: [
              { status: { in: ["Review", "Sold"] } },
              { status: "Held", expires: { gt: new Date() } },
            ],
          },
        })) < Number(c.limit),
        "Coupon limit reached",
      );
    if (c.category)
      check(
        (await d.product.count({
          where: {
            id: { in: lines.map((l) => l.productId).filter(Boolean) },
            categoryId: c.category,
          },
        })) === lines.length,
        "Coupon does not cover this cart",
      );
    discount = c.percent
      ? Math.floor((subtotal * Number(c.percent)) / 100)
      : Number(c.fixed);
  }
  const fee =
    (zone.freeAt && subtotal - discount >= Number(zone.freeAt)
      ? 0
      : Number(zone.fee)) + (delivery.gift ? Number(cfg.wrapFee || 0) : 0);
  const total = subtotal + fee - discount;
  check(
    [discount, fee, total].every((n) => Number.isSafeInteger(n) && n >= 0) &&
      discount <= subtotal &&
      total > 0 &&
      total < 2147483647,
    "Invalid checkout total",
  );

  const h = await d.hold.create({
    data: {
      owner: r.owner,
      expires,
      lines: { create: lines },
      delivery,
      quoteId,
      coupon,
      fee,
      total,
      subtotal,
      discount,
    },
    include: info,
  });
  return { ...h, accounts: accounts(cfg) };
}
async function submit(d, r) {
  const h = await d.hold.findUnique({
    where: { id: r.params.id },
    include: info,
  });
  if (!(
    h?.order?.status === "Payment issue" &&
    (await access(r, "track", h.order.id))
  ))
    owner(r, h);
  const b = r.body;
  check(
    b.terms === true && b.fileId && b.method && b.reference,
    "Payment proof and terms required",
  );
  const reference = z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9-]{4,80}$/)
    .parse(b.reference);
  const f = await d.upload.findUnique({
    where: { id: required.parse(b.fileId) },
  });
  check(
    f &&
      f.owner === r.owner &&
      f.purpose === "proof" &&
      f.valid &&
      f.holdId === h.id,
    "Upload your payment screenshot",
  );
  const used = await d.payment.findUnique({ where: { fileId: f.id } });
  if (used && used.orderId === h.order?.id) return h.order;
  check(!used, "Receipt already used");
  check(
    held(h) || h.order?.status === "Payment issue",
    "Reservation expired. If you paid, request help using this reference.",
  );
  check(
    accounts(await settings(d)).some((a) => a.method === b.method),
    "Choose a valid payment method",
  );
  const o =
    h.order ||
    (await d.order.create({
      data: { holdId: h.id, email: h.delivery.email, userId: r.user?.id },
    }));
  const duplicate = await d.payment.findFirst({
    where: {
      orderId: { not: o.id },
      OR: [{ method: b.method, reference }, { file: { digest: f.digest } }],
    },
  });
  await d.payment.create({
    data: {
      orderId: o.id,
      method: b.method,
      fileId: f.id,
      reference,
      ...(duplicate ? { status: "Duplicate flagged" } : {}),
    },
  });
  await d.order.update({
    where: { id: o.id },
    data: { status: "Payment under review" },
  });
  await d.hold.update({ where: { id: h.id }, data: { status: "Review" } });
  if (h.quoteId)
    await d.commission.updateMany({
      where: { quotes: { some: { id: h.quoteId } } },
      data: { status: "Purchased" },
    });
  await notify(d, { ...o, hold: h }, "Payment under review");
  return { id: o.id, number: o.number };
}
const stages = {
  Confirmed: ["In preparation", "In production"],
  "In preparation": ["Ready for dispatch"],
  "In production": ["Ready for dispatch"],
  "Ready for dispatch": ["Dispatched"],
  Dispatched: ["Delivered"],
};
async function decide(d, r) {
  const o = await d.order.findUnique({
    where: { id: r.params.id },
    include: orderInclude,
  });
  check(o, "Unknown order", 404);
  const {
    action,
    note = "",
    courier,
    tracking,
    reference,
    amount,
    restock,
    confirmed,
  } = r.body;
  const h = o.hold,
    p = o.payments[0],
    status = o.status;
  let data = {},
    hold,
    restore = false;
  if (action === "Restore" || action === "Purge") {
    check(o.deleted);
    if (action === "Purge") {
      check(
        status === "Cancelled" &&
          !o.payments.some((x) => x.credit) &&
          !o.refunds.length,
        "Retain financial history",
      );
      await d.payment.deleteMany({ where: { orderId: o.id } });
      await d.upload.updateMany({
        where: { holdId: h.id },
        data: { valid: false },
      });
      await d.order.delete({ where: { id: o.id } });
      await d.hold.update({ where: { id: h.id }, data: { delivery: {} } });
      return log(d, r, action, o.id, { note });
    }
    data = { deleted: null, deletedBy: null, reason: null };
  } else {
    check(!o.deleted, "Restore this order first");
    if (action === "Delete") {
      check(
        ["Cancelled", "Delivered", "Refunded"].includes(status),
        "Resolve the order first",
      );
      check(
        !(await d.entry.count({ where: { subject: o.id, kind: "Dispute" } })),
        "Resolve open disputes first",
      );
      data = {
        deleted: new Date(),
        deletedBy: r.owner,
        reason: required.parse(note),
      };
    } else if (
      ["Verify", "Request correction", "Reject", "Hold"].includes(action)
    ) {
      check(
        ["Payment under review", "Payment issue"].includes(status) &&
          h.status === "Review" &&
          p &&
          !p.credit,
        "Already reviewed",
      );
      if (action === "Verify") {
        if (p.status === "Duplicate flagged")
          check(note.trim(), "Explain how the duplicate flag was resolved");
        check(
          confirmed === true && Number(amount) === h.total,
          "Match the actual credit and full amount",
        );
        for (const l of h.lines)
          if (l.productId) {
            check(
              (
                await d.product.updateMany({
                  where: { id: l.productId, stock: { gte: l.qty } },
                  data: { stock: { decrement: l.qty } },
                })
              ).count,
              "Stock unavailable",
            );
          }
        hold = "Sold";
        data.status = "Confirmed";
      } else {
        required.parse(note);
        data.status =
          action === "Hold" ? "Payment under review" : "Payment issue";
      }
      await d.payment.update({
        where: { id: p.id },
        data: {
          status: action === "Verify" ? "Verified" : action,
          reviewed: new Date(),
          reviewedBy: r.owner,
          ...(action === "Verify"
            ? { credit: p.method + "-" + p.reference }
            : {}),
        },
      });
    } else if (action === "Cancel") {
      check(
        h.status === "Review" && confirmed === true,
        "Confirm no transfer was received or use refund",
      );
      required.parse(note);
      data.status = "Cancelled";
      hold = "Released";
    } else if (action === "Refund") {
      check(
        h.status === "Sold" && confirmed === true,
        "Confirm the refund was made",
      );
      const sum = o.refunds.reduce((v, x) => v + x.amount, 0) + Number(amount);
      check(
        Number.isInteger(+amount) && +amount > 0 && sum <= h.total,
        "Incorrect refund amount",
      );
      await d.refund.create({
        data: {
          orderId: o.id,
          amount: +amount,
          reference: required.parse(reference),
          reason: required.parse(note),
        },
      });
      if (sum === h.total) {
        data.status = "Refunded";
        hold = "Refunded";
        restore = !!restock && !o.restoredStock;
      }
    } else if (action === "Resolve") {
      required.parse(note);
      await d.entry.updateMany({
        where: { kind: "Dispute", subject: o.id },
        data: { kind: "Resolved" },
      });
    } else {
      check(
        stages[status]?.includes(action) && h.status === "Sold",
        "Invalid order transition",
      );
      data.status = action;
      if (action === "Dispatched") {
        data.courier = required.parse(courier);
        data.tracking = required.parse(tracking);
      }
    }
  }
  if (restore) {
    for (const l of h.lines)
      if (l.productId)
        await d.product.update({
          where: { id: l.productId },
          data: { stock: { increment: l.qty } },
        });
    data.restoredStock = true;
  }
  if (hold)
    await d.hold.update({ where: { id: h.id }, data: { status: hold } });
  if (h.quoteId && data.status)
    await d.commission.updateMany({
      where: { quotes: { some: { id: h.quoteId } } },
      data: { status: data.status },
    });
  await d.order.update({ where: { id: o.id }, data });
  await log(d, r, action, o.id, {
    note,
    previous: status,
    next: data.status || status,
    payment: p?.id,
  });
  if (!["Delete", "Restore"].includes(action))
    await notify(d, o, (data.status || action) + (note ? " • " + note : ""));
  return {};
}
export function orders(a) {
  a.post("/api/holds", async (r, res) =>
    res.json(await tx((d) => reserve(d, r))),
  );
  a.get("/api/holds/:id", async (r, res) => {
    const h = await db.hold.findUnique({
      where: { id: r.params.id },
      include: info,
    });
    if (!(
      h?.order?.status === "Payment issue" &&
      (await access(r, "track", h.order.id))
    ))
      owner(r, h);
    res.json({ ...h, accounts: accounts(await settings(db)) });
  });
  a.post("/api/holds/:id/submit", async (r, res) =>
    res.json(await tx((d) => submit(d, r))),
  );
  a.post("/api/admin/orders/:id", admin, async (r, res) =>
    res.json(await tx((d) => decide(d, r))),
  );
  a.post("/api/recover", async (r, res) => {
    const o = await db.order.findFirst({
      where: {
        number: Number(r.body.number) || -1,
        email: email.parse(r.body.email),
      },
    });
    if (o)
      await issue(
        db,
        "track",
        o.id,
        o.email,
        "Order tracking",
        "track/" + o.id,
      );
    res.json({});
  });
  a.all("/api/track/:id", async (r, res) => {
    const o = await db.order.findUnique({
      where: { id: r.params.id },
      include: orderInclude,
    });
    check(o && !o.deleted, "Unavailable", 404);
    const linked = await access(r, "track", o.id);
    if (!linked) owner(r, o.hold);
    if (r.method === "POST") {
      await entry(db, "Dispute", o.id, r.owner, {
        text: required.parse(r.body.text),
      });
      return res.json({});
    }
    res.json({
      ...o,
      payments: o.payments.map((p) => ({ method: p.method, status: p.status })),
      history: await db.entry.findMany({
        where: { kind: "Update", subject: o.id },
        orderBy: { created: "asc" },
      }),
      canCorrect: linked || r.owner === o.hold.owner,
    });
  });
}
