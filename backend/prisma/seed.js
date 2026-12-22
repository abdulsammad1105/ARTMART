import "dotenv/config";
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
if (process.env.LIVE !== "false")
  throw Error("Sample records require LIVE=false");
for (const name of [
  "Crochet",
  "Paintings",
  "Calligraphy",
  "Sketches",
  "Drawings",
  "Pipe Cleaner Art",
  "Handmade Flowers",
])
  await db.category.upsert({ where: { name }, update: {}, create: { name } });
for (const [name, category, price, stock, image, short, description] of [
  [
    "Ribbon Tulips",
    "Handmade Flowers",
    1850,
    8,
    "flowers",
    "A hand-tied bunch of tulips and daisies.",
    "Cherry tulips and soft peach buds sit among tiny cream daisies. Wrapped in striped paper with a red bow.",
  ],
  [
    "Honey Bear",
    "Crochet",
    950,
    5,
    "bear",
    "A little crochet companion with a red bow.",
    "Worked in warm brown yarn with a soft filled body. Keep dry and spot clean gently.",
  ],
  [
    "Summer Hills",
    "Paintings",
    3200,
    1,
    "painting",
    "An original study of a sunlit meadow.",
    "Soft green slopes, pale blue sky and a scattering of daisies. The piece is supplied unframed.",
  ],
]) {
  const sku = "DEMO-" + image;
  await db.product.upsert({
    where: { sku },
    update: {},
    create: {
      name,
      sku,
      price,
      stock,
      images: ["/" + image + ".svg"],
      short,
      description,
      kind: stock === 1 ? "Original" : "Ready-made",
      category: { connect: { name: category } },
      details: {
        materials: category,
        days: 2,
        size: stock === 1 ? "A4" : "18 cm",
        custom: true,
      },
      published: true,
      featured: true,
    },
  });
}
await db.$disconnect();
