import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { randomBytes, createHash } from "node:crypto";
import { z } from "zod";
import { Resend } from "resend";
export const db = new PrismaClient(),
  live = process.env.LIVE === "true",
  origin = process.env.APP_URL || "http://localhost:5173";
export const token = () => randomBytes(32).toString("hex"),
  hash = (x) => createHash("sha256").update(x).digest("hex");
export function check(ok, msg = "Invalid details", status = 400) {
  if (!ok) throw Object.assign(new Error(msg), { status });
}
export const required = z.string().trim().min(1).max(3000),
  email = z.string().trim().email().toLowerCase(),
  amount = z.coerce.number().int().min(1).max(10000000);
export const tx = (fn) =>
  db.$transaction(
    async (d) => {
      await d.$executeRawUnsafe("SELECT pg_advisory_xact_lock(72914)");
      return fn(d);
    },
    { timeout: 15000 },
  );
export const entry = (d, kind, subject, actor, data) =>
  d.entry.create({ data: { kind, subject, actor, data } });
export const log = (d, r, action, id, data = {}) =>
  entry(d, "Audit", id, r.owner, { action, ...data });
export const mail = (d, to, body) =>
  d.mail.create({ data: { email: to, body: "ARTMART\n\n" + body } });
export const settings = async (d) =>
  (await d.setting.findUnique({ where: { key: "site" } }))?.value || {};
export const owner = (r, item) =>
  check(r.user?.admin || item?.owner === r.owner, "Access denied", 403);
export const auth = (r, res, next) =>
  r.user ? next() : res.status(401).json({ error: "Sign in first" });
export const admin = (r, res, next) =>
  r.user?.admin
    ? next()
    : res.status(403).json({ error: "Administrator only" });
export const orderInclude = {
  hold: { include: { lines: true } },
  payments: { orderBy: { created: "desc" } },
  refunds: true,
};
export async function issue(d, kind, subject, to, message, path) {
  const value = token();
  await entry(d, "Token", subject, hash(value), { kind });
  await mail(d, to, message + "\n" + origin + "/" + path + "#" + value);
}
export async function access(r, kind, id) {
  if (!r.get("X-Access")) return false;
  return !!(await db.entry.findFirst({
    where: {
      kind: "Token",
      subject: id,
      actor: hash(r.get("X-Access")),
      created: { gt: new Date(Date.now() - 7 * 86400000) },
      data: { path: ["kind"], equals: kind },
    },
  }));
}
export async function notify(d, o, text) {
  await entry(d, "Update", o.id, o.hold.owner, { text });
  await issue(
    d,
    "track",
    o.id,
    o.email,
    "Order AM-" +
      o.number +
      " • " +
      text +
      "\nTotal PKR " +
      o.hold.total +
      "\n" +
      o.hold.lines.map((l) => l.qty + " × " + l.name).join("\n"),
    "track/" + o.id,
  );
}
export async function jobs() {
  await db.upload.updateMany({
    where: {
      purpose: "proof",
      valid: true,
      payments: { none: {} },
      created: { lt: new Date(Date.now() - 86400000) },
    },
    data: { valid: false },
  });
  await db.session.deleteMany({ where: { expires: { lt: new Date() } } });
  await tx((d) =>
    d.hold.updateMany({
      where: { status: "Held", expires: { lt: new Date() } },
      data: { status: "Expired" },
    }),
  );
  if (!live) return;
  const client = new Resend(process.env.RESEND_API_KEY);
  for (const m of await db.mail.findMany({
    where: { sent: false, tries: { lt: 8 } },
    take: 10,
  })) {
    const { error } = await client.emails.send(
      {
        from: process.env.MAIL_FROM,
        to: m.email,
        subject: "ARTMART • Studio update",
        text: m.body,
      },
      { idempotencyKey: m.id },
    );
    await db.mail.update({
      where: { id: m.id },
      data: {
        sent: !error,
        tries: { increment: 1 },
        ...(!error ? { body: "Delivered" } : {}),
      },
    });
  }
}
