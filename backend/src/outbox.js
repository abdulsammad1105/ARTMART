import { db, live } from "./core.js";
if (live) throw Error("Preview disabled in live mode");
const messages = await db.mail.findMany({
  orderBy: { created: "desc" },
  take: 12,
});
for (const m of messages) console.log(m.email, m.created, m.body);
await db.$disconnect();
