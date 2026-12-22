import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import argon2 from "argon2";
const db = new PrismaClient(),
  email = process.env.ADMIN_EMAIL?.toLowerCase(),
  password = process.env.ADMIN_PASSWORD;
if (!email || !password || password.length < 14)
  throw Error(
    "Supply ADMIN_EMAIL and a unique ADMIN_PASSWORD (14+ characters) for provisioning.",
  );
await db.user.create({
  data: {
    name: "Administrator",
    phone: "",
    admin: true,
    email,
    verified: true,
    hash: await argon2.hash(password),
  },
});
await db.$disconnect();
