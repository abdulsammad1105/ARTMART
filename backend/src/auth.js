import {
  db,
  token,
  hash,
  email,
  required,
  check,
  live,
  issue,
  auth,
  tx,
  entry,
} from "./core.js";
import argon2 from "argon2";
import { TOTP, Secret } from "otpauth";
import { z } from "zod";
import { rateLimit } from "express-rate-limit";
export async function verify(u, password, otp) {
  check(
    u &&
      !u.suspended &&
      (await argon2.verify(u.hash, required.parse(password))),
    "Invalid credentials",
    401,
  );
  if (u.admin && process.env.ADMIN_TOTP_SECRET)
    check(
      new TOTP({
        secret: Secret.fromBase32(process.env.ADMIN_TOTP_SECRET),
      }).validate({ token: otp || "", window: 1 }) !== null,
      "Enter authenticator code",
      401,
    );
}
async function rotate(r, res, userId, remember) {
  const key = token(),
    maxAge = (remember ? 30 : 1) * 86400000;
  if (r.session) await db.session.deleteMany({ where: { id: r.session.id } });
  const session = await db.session.create({
    data: {
      id: hash(key),
      guest: token(),
      userId,
      expires: new Date(Date.now() + maxAge),
    },
  });
  res.cookie("art", key, {
    maxAge,
    httpOnly: true,
    sameSite: "lax",
    secure: live,
    path: "/",
  });
  return session;
}
export async function session(r, res, next) {
  let s =
    r.cookies.art &&
    (await db.session.findUnique({
      where: { id: hash(r.cookies.art) },
      include: { user: true },
    }));
  if (!s || s.expires < new Date() || s.user?.suspended)
    s = await rotate(r, res, null, true);
  r.session = s;
  r.user = s.user;
  r.owner = s.userId || s.guest;
  next();
}
const password = z.string().min(10).max(128);
export function accounts(a) {
  a.get("/api/me", (r, res) =>
    res.json(r.user ? { ...r.user, hash: undefined } : null),
  );
  a.use("/api/auth", rateLimit({ windowMs: 600000, limit: 40 }));
  a.post("/api/auth/:op", async (r, res) => {
    const b = r.body,
      op = r.params.op;
    if (op === "logout") {
      await rotate(r, res, null, true);
      return res.json({});
    }
    if (["reset", "verify"].includes(op)) {
      await tx(async (d) => {
        const rec = await d.entry.findFirst({
          where: {
            kind: "Token",
            actor: hash(required.parse(b.token)),
            created: { gt: new Date(Date.now() - 3600000) },
          },
        });
        check(rec?.data.kind === op, "Invalid or expired link");
        await d.user.update({
          where: { id: rec.subject },
          data:
            op === "verify"
              ? { verified: true }
              : { hash: await argon2.hash(password.parse(b.password)) },
        });
        if (op === "reset")
          await d.session.deleteMany({ where: { userId: rec.subject } });
        await d.entry.deleteMany({
          where: {
            kind: "Token",
            subject: rec.subject,
            data: { path: ["kind"], equals: op },
          },
        });
      });
      return res.json({});
    }
    const address = email.parse(b.email);
    let u = await db.user.findUnique({ where: { email: address } });
    if (["forgot", "resend"].includes(op)) {
      if (u)
        await issue(
          db,
          op === "forgot" ? "reset" : "verify",
          u.id,
          address,
          "Your one-hour link",
          op === "forgot" ? "reset" : "verify",
        );
      return res.json({});
    }
    if (op === "register") {
      check(
        !u && b.terms,
        "Check your details and accept the terms, or sign in.",
      );
      u = await db.user.create({
        data: {
          email: address,
          name: required.parse(b.name),
          phone: required.parse(b.phone),
          hash: await argon2.hash(password.parse(b.password)),
        },
      });
      await issue(
        db,
        "verify",
        u.id,
        address,
        "Welcome! Verify your email within one hour.",
        "verify",
      );
    } else {
      check(op === "login");
      await verify(u, b.password, b.otp);
    }
    await rotate(r, res, u.id, b.remember);
    res.json({ admin: u.admin });
  });
  a.post("/api/profile", auth, async (r, res) => {
    const b = r.body,
      id = r.user.id;
    if (b.action === "delete") {
      await entry(db, "Deletion request", id, id, { email: r.user.email });
    } else if (b.action === "logoutAll" || b.action === "password") {
      if (b.action === "password") {
        await verify(r.user, b.current, b.otp);
        await db.user.update({
          where: { id },
          data: { hash: await argon2.hash(password.parse(b.password)) },
        });
      }
      await db.session.deleteMany({ where: { userId: id } });
    } else
      await db.user.update({
        where: { id },
        data: z
          .object({
            name: required,
            phone: required,
            wishlist: z.array(required).max(500),
            addresses: z.array(required).max(20),
            cart: z
              .array(
                z.object({
                  id: required,
                  qty: z.number().int().positive().max(100),
                  variant: z.string().max(200),
                }),
              )
              .max(100),
          })
          .partial()
          .parse(b),
      });
    res.json({});
  });
}
