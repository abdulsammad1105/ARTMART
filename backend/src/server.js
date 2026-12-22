import PDFDocument from "pdfkit";
import express from "express";
import helmet from "helmet";
import cookies from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import { db, check, admin, live, origin, orderInclude, jobs } from "./core.js";
import { session, accounts } from "./auth.js";
import { files, cleanup } from "./files.js";
import { store } from "./store.js";
import { orders } from "./orders.js";
import path from "node:path";
import { pathToFileURL } from "node:url";
if (
  live &&
  (!origin.startsWith("https://") ||
    !process.env.SUPABASE_URL ||
    !process.env.MAIL_FROM ||
    !process.env.RESEND_API_KEY)
)
  throw Error("Complete live configuration first");
export const app = express();
app.set("trust proxy", 1);
app.use(
  helmet({
    strictTransportSecurity: live ? undefined : false,
    contentSecurityPolicy: {
      directives: {
        "img-src": ["'self'", "blob:", "data:", "https:"],
        "upgrade-insecure-requests": live ? [] : null,
      },
    },
  }),
);
app.get("/api/health", async (r, res) => {
  await db.$queryRawUnsafe("SELECT 1");
  res.json({ ready: true });
});
app.use(
  "/api",
  rateLimit({ windowMs: 60000, limit: 500 }),
  cookies(),
  express.json({ limit: "150kb" }),
  (r, res, next) => {
    res.set("Cache-Control", "no-store");
    if (!["GET", "HEAD"].includes(r.method))
      check(
        r.get("X-Artmart") === "1" &&
          (!r.get("Origin") ||
            r.get("Origin") === origin ||
            (!live &&
              ["http://localhost:4000", "http://localhost:5173"].includes(
                r.get("Origin"),
              ))),
        "Invalid request origin",
        403,
      );
    next();
  },
  session,
);
app.use("/api/admin", admin);
app.get("/sitemap.xml", async (r, res) => {
  const products = await db.product.findMany({
    where: { published: true, archived: false, category: { active: true } },
    select: { id: true },
  });
  const urls = [
    "/",
    "/shop",
    "/collections",
    "/custom",
    "/contact",
    "/about",
    ...products.map((x) => "/products/" + x.id),
  ];
  res
    .type("application/xml")
    .send(
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        urls
          .map((url) => "<url><loc>" + origin + url + "</loc></url>")
          .join("") +
        "</urlset>",
    );
});
app.post("/api/admin/report", (r, res) => {
  const pdf = new PDFDocument({ layout: "landscape" });
  res.type("pdf");
  pdf.pipe(res);
  pdf.fontSize(18).text("ARTMART report").moveDown();
  pdf.fontSize(10).text(Object.keys(r.body.rows[0]).join(" | "));
  for (const row of r.body.rows)
    pdf.moveDown().text(Object.values(row).join(" | "));
  pdf.end();
});
accounts(app);
files(app);
store(app);
orders(app);
app.get("/api/admin/data", async (r, res) => {
  const [orders, requests, users, events] = await Promise.all([
    db.order.findMany({ include: orderInclude, orderBy: { created: "desc" } }),
    db.commission.findMany({
      include: { quotes: true },
      orderBy: { created: "desc" },
    }),
    db.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        suspended: true,
        admin: true,
        created: true,
        phone: true,
      },
    }),
    db.entry.findMany({
      where: { kind: { not: "Token" } },
      orderBy: { created: "desc" },
    }),
  ]);
  res.json({ orders, requests, users, events });
});
app.use("/api", (r, res) =>
  res.status(404).json({ error: "Unknown endpoint" }),
);
app.use(express.static("frontend/dist"));
app.get("/{*splat}", (r, res) =>
  res.sendFile(path.resolve("frontend/dist/index.html")),
);
app.use((e, r, res, next) => {
  if (res.headersSent) return next(e);
  const input =
    e.name === "ZodError" ||
    e.name === "MulterError" ||
    e.code?.startsWith("P2");
  if (!input && !e.status) console.error(e.name, e.code);
  res.status(e.status || (input ? 400 : 500)).json({
    error:
      e.issues?.[0]?.message ||
      (e.status || e.name === "MulterError"
        ? e.message
        : e.code === "P2002"
          ? "Already recorded. Check the reference."
          : input
            ? "Invalid or linked record. Check your details."
            : "Service unavailable. Please retry."),
  });
});
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  app.listen(process.env.PORT || 4000, live ? "0.0.0.0" : "127.0.0.1", () =>
    console.log("ARTMART API ready"),
  );
  setInterval(
    () =>
      jobs()
        .then(cleanup)
        .catch((e) => console.error(e.name)),
    30000,
  );
}
