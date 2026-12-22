import { db, live, token, hash, check, tx, owner, access } from "./core.js";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";
import multer from "multer";
import fs from "node:fs/promises";
import { rateLimit } from "express-rate-limit";
const cloud = process.env.SUPABASE_URL
  ? createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
    ).storage
  : null;
const bucket = (f) =>
  f.purpose === "product"
    ? "catalogue"
    : f.purpose === "proof"
      ? "receipts"
      : "references";
async function save(f, buffer) {
  if (cloud) {
    const { error } = await cloud
      .from(bucket(f))
      .upload(f.key, buffer, { contentType: "image/webp" });
    check(!error, "Storage unavailable", 503);
  } else {
    check(!live);
    await fs.mkdir(".local", { recursive: true });
    await fs.writeFile(".local/" + f.key, buffer);
  }
}
export async function cleanup() {
  for (const f of await db.upload.findMany({
    where: {
      valid: false,
      payments: { none: {} },
      created: { lt: new Date(Date.now() - 86400000) },
    },
    take: 50,
  })) {
    if (cloud) {
      const { error } = await cloud.from(bucket(f)).remove([f.key]);
      if (error) continue;
    } else await fs.rm(".local/" + f.key, { force: true });
    await db.upload.deleteMany({ where: { id: f.id, valid: false } });
  }
}
export function files(a) {
  a.post(
    "/api/upload/:purpose",
    rateLimit({ windowMs: 60000, limit: 40 }),
    multer({ limits: { fileSize: 5242880, files: 1 } }).single("image"),
    async (r, res) => {
      const { purpose } = r.params,
        holdId = r.body.holdId || null;
      check(
        ["product", "proof", "reference", "review", "support"].includes(
          purpose,
        ) && r.file,
        "Select an image",
      );
      if (purpose === "product")
        check(r.user?.admin, "Administrator only", 403);
      const image = sharp(r.file.buffer, { limitInputPixels: 26000000 });
      const meta = await image.metadata().catch(() => null);
      check(
        meta &&
          ["jpeg", "png", ...(purpose === "proof" ? [] : ["webp"])].includes(
            meta.format,
          ) &&
          r.file.mimetype === "image/" + meta.format &&
          r.file.originalname.match(
            purpose === "proof" ? /\.(jpe?g|png)$/i : /\.(jpe?g|png|webp)$/i,
          ),
        "Unsupported image",
      );
      const buffer = await image
        .rotate()
        .resize({ width: 2000, withoutEnlargement: true })
        .webp({ quality: 88 })
        .toBuffer();
      const f = {
        purpose,
        owner: r.owner,
        key: token() + ".webp",
        digest: hash(buffer),
        holdId,
      };
      if (purpose === "proof") {
        const h = await db.hold.findUnique({
          where: { id: holdId || "" },
          include: { order: true },
        });
        check(
          (h?.owner === r.owner ||
            (h?.order?.status === "Payment issue" &&
              (await access(r, "track", h.order.id)))) &&
            ((h.status === "Held" && h.expires > new Date()) ||
              h.order?.status === "Payment issue"),
          "Checkout unavailable",
        );
      } else check(!holdId);
      await save(f, buffer);
      const file = await tx(async (d) => {
        if (holdId)
          await d.upload.updateMany({
            where: { holdId, payments: { none: {} } },
            data: { valid: false },
          });
        return d.upload.create({ data: f });
      });
      res.json({ id: file.id });
    },
  );
  a.delete("/api/upload/:id", async (r, res) => {
    await tx((d) =>
      d.upload.updateMany({
        where: {
          id: r.params.id,
          owner: r.owner,
          payments: { none: {} },
          purpose: "proof",
        },
        data: { valid: false },
      }),
    );
    res.json({});
  });
  a.get("/api/files/:id", async (r, res) => {
    const f = await db.upload.findUnique({ where: { id: r.params.id } });
    check(f?.valid, "Image unavailable", 404);
    if (f.purpose !== "product") {
      if (f.purpose === "proof") check(r.user?.admin, "Private receipt", 403);
      else if (
        f.purpose === "review" &&
        (await db.entry.findFirst({
          where: {
            kind: "Review",
            data: { path: ["image"], equals: f.id },
            AND: [{ data: { path: ["approved"], equals: true } }],
          },
        }))
      ) {
        /* Approved review photo. */
      } else if (
        f.purpose === "reference" &&
        r.query.request &&
        (await access(r, "quote", r.query.request)) &&
        (
          await db.commission.findUnique({ where: { id: r.query.request } })
        )?.details.files.includes(f.id)
      ) {
        /* A valid request link grants reference access only. */
      } else owner(r, f);
      res.set("Cache-Control", "private, no-store");
    }
    if (cloud) {
      const { data, error } = await cloud
        .from(bucket(f))
        .createSignedUrl(f.key, 60);
      check(!error);
      return res.redirect(data.signedUrl);
    }
    res.type("webp").send(await fs.readFile(".local/" + f.key));
  });
}
