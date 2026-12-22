import { test, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import sharp from "sharp";
import { randomUUID } from "node:crypto";
import { db } from "../backend/src/core.js";
import { app } from "../backend/src/server.js";
const run = randomUUID();
const buyer = request.agent(app),
  other = request.agent(app),
  admin = request.agent(app);
const write = (who, url) => who.post("/api" + url).set("X-Artmart", "1");
const send = (who, url, b) => write(who, url).send(b);
const upload = (agent, holdId, buff = picture, name = "proof.png") =>
  write(agent, "/upload/proof")
    .field("holdId", holdId)
    .attach("image", buff, name);
const delivery = {
  name: "Test",
  email: "test@example.invalid",
  phone: "03000000000",
  city: "Islamabad",
  address: "Test road",
  province: "ICT",
  postal: "44000",
};
const custom = {
  ...delivery,
  category: "Painting",
  quantity: 1,
  description: "An autumn scene",
};
let picture, product, hold, proof, order;
const body = () => ({
  terms: true,
  reference: run,
  method: "JazzCash",
  fileId: proof,
});
const submit = (b = body()) => send(buyer, "/holds/" + hold + "/submit", b);
beforeAll(async () => {
  if (process.env.LIVE !== "false" || process.env.ALLOW_TEST_DATA !== "yes")
    throw Error("Use a disposable test database and ALLOW_TEST_DATA=yes");
  picture = await sharp({
    create: { width: 12, height: 12, channels: 3, background: "#ab1234" },
  })
    .png()
    .toBuffer();
  for (const agent of [buyer, other, admin])
    await agent.get("/api/me").expect(200);
  const email = run + "@example.invalid";
  await send(admin, "/auth/register", {
    ...delivery,
    email,
    terms: true,
    password: run,
  }).expect(200);
  await db.user.update({ where: { email }, data: { admin: true } });
  const c = await db.category.create({ data: { name: run } });
  product = await db.product.create({
    data: {
      name: "Original",
      price: 100,
      stock: 1,
      kind: "Original",
      images: [],
      categoryId: c.id,
      short: "A",
      description: "B",
      published: true,
      details: {},
    },
  });
});
afterAll(async () => {
  await db.$disconnect();
});
test("customer cannot open admin data", async () => {
  await buyer.get("/api/admin/data").expect(403);
});
test("only one reservation succeeds for final piece", async () => {
  const payload = { items: [{ id: product.id, qty: 1 }], delivery };
  const pair = await Promise.all([
    send(buyer, "/holds", payload),
    send(buyer, "/holds", payload),
  ]);
  expect(pair.map((x) => x.status).sort()).toEqual([200, 409]);
  hold = pair.find((x) => x.status === 200).body.id;
});
test("01, 02, 07 missing proof never creates an order", async () => {
  await submit({}).expect(400);
  await submit().expect(400);
  expect(await db.order.count({ where: { holdId: hold } })).toBe(0);
});
test("05, 06 reject disguised and oversize files", async () => {
  await upload(buyer, hold, Buffer.from("abc")).expect(400);
  await upload(buyer, hold, Buffer.alloc(5242881)).expect(400);
});
test("03, 04, 10 enforce reference, ownership and removal", async () => {
  proof = (await upload(buyer, hold).expect(200)).body.id;
  await submit({ ...body(), reference: "" }).expect(400);
  await send(other, "/holds/" + hold + "/submit", body()).expect(403);
  await other.get("/api/files/" + proof).expect(403);
  await buyer
    .delete("/api/upload/" + proof)
    .set("X-Artmart", "1")
    .expect(200);
  await submit().expect(400);
});
test("08, 09 review and idempotency", async () => {
  proof = (await upload(buyer, hold).expect(200)).body.id;
  const a = await submit().expect(200),
    b = await submit().expect(200);
  order = a.body.id;
  expect(order).toBe(b.body.id);
  expect((await db.order.findUnique({ where: { id: order } })).status).toBe(
    "Payment under review",
  );
  await buyer.get("/api/files/" + proof).expect(403);
  await admin.get("/api/files/" + proof).expect(200);
});
test("11 approval deducts one unit exactly once", async () => {
  const url = "/admin/orders/" + order;
  await send(admin, url, { action: "Dispatched" }).expect(400);
  const b = { action: "Verify", confirmed: true, amount: 350 };
  await send(admin, url, b).expect(200);
  await send(admin, url, b).expect(400);
  expect(
    (await db.product.findUnique({ where: { id: product.id } })).stock,
  ).toBe(0);
});
test("refund, delete, restore preserve financial history", async () => {
  const url = "/admin/orders/" + order;
  await send(admin, url, { action: "Delete", note: "test" }).expect(400);
  const b = {
    action: "Refund",
    confirmed: true,
    amount: 350,
    reference: run,
    note: "test",
    restock: true,
  };
  await send(admin, url, b).expect(200);
  await send(admin, url, b).expect(400);
  await send(admin, url, { action: "Delete", note: "test" }).expect(200);
  await send(admin, url, { action: "Restore" }).expect(200);
  expect(
    (await db.product.findUnique({ where: { id: product.id } })).stock,
  ).toBe(1);
  expect(await db.refund.count({ where: { orderId: order } })).toBe(1);
});
test("12 commission works without pictures", async () => {
  await send(buyer, "/requests", custom).expect(200);
});
test("13 reference images are private and optional", async () => {
  const ids = [];
  for (let i = 0; i < 5; i++)
    ids.push(
      (
        await write(buyer, "/upload/reference")
          .attach("image", picture, "idea.png")
          .expect(200)
      ).body.id,
    );
  await send(buyer, "/requests", { ...custom, files: ids }).expect(200);
  await send(buyer, "/requests", { ...custom, files: [...ids, ids[0]] }).expect(
    400,
  );
  await other.get("/api/files/" + ids[0]).expect(403);
  await admin.get("/api/files/" + ids[0]).expect(200);
});
test('quote revision retains approved scope and forbids a stale acceptance',async()=>{
 const {body:c}=await send(buyer,'/requests',custom).expect(200)
 const url='/request/'+c.id
 const proposal={action:'Quote',days:4,specs:'Two A4 drawings',price:2000,expires:new Date(Date.now()+86400000).toISOString()}
 await send(admin,url,proposal).expect(200)
 const q=(await buyer.get('/api'+url)).body.quotes[0]
 await send(buyer,url,{action:'Revision requested',quoteId:q.id}).expect(200)
 await send(admin,url,{...proposal,price:1950}).expect(200)
 await send(buyer,url,{action:'Accepted',quoteId:q.id}).expect(400)
 const current=(await buyer.get('/api'+url)).body.quotes[0]
 await send(buyer,url,{action:'Accepted',quoteId:current.id}).expect(200)
 const b={delivery,quoteId:current.id}
 await send(other,'/holds',b).expect(403)
 const {body:h}=await send(buyer,'/holds',b).expect(200)
 expect(h.total).toBe(2200)
 await send(buyer,'/holds',b).expect(400)
 await send(buyer,'/holds/'+h.id+'/submit',{reference:'CUST123',terms:true,method:'JazzCash'}).expect(400)
})
test('expired reservation releases availability and cannot accept new proof',async()=>{
 const b={items:[{id:product.id,qty:1,price:1}],delivery}
 const h=(await send(buyer,'/holds',b).expect(200)).body
 expect(h.total).toBe(350)
 await db.hold.update({where:{id:h.id},data:{expires:new Date(Date.now()-10000)}})
 await upload(buyer,h.id).expect(400)
 await send(other,'/holds',b).expect(200)
})
