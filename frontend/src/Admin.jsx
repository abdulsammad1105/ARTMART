import { useState } from "react";
import { Link } from "react-router-dom";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Remote, Summary } from "./pages";
import {
  Field,
  Form,
  Upload,
  useShop,
  money,
  post,
  file,
  error,
  Dialog,
} from "./shared";
const tabs = [
  "Overview",
  "Products",
  "Categories",
  "Inventory",
  "Orders",
  "Payment verification",
  "Custom requests",
  "Quotations",
  "Customers",
  "Reviews",
  "Coupons",
  "Delivery",
  "Refunds",
  "Reports",
  "Website content",
  "Notifications",
  "Activity logs",
  "Settings",
  "Recycle Bin",
];
const day = (d) =>
  new Date(d).toLocaleDateString("sv-SE", { timeZone: "Asia/Karachi" });
function Catalog({ item: p = {}, category, run }) {
  const { all } = useShop(),
    [pics, set] = useState([]),
    [busy, lock] = useState(false),
    [images, update] = useState(p.images || []);
  const save = async (b) => {
    const {
      name,
      rank,
      cover,
      parent,
      active,
      kind,
      categoryId,
      short,
      description,
      price,
      sale,
      stock,
      featured,
      published,
      custom,
      ...details
    } = b;
    await run(
      "catalog/" + (category ? "category" : "product"),
      category
        ? {
            id: p.id,
            name,
            rank,
            cover,
            parent: parent || null,
            active: !!active,
          }
        : {
            id: p.id,
            name,
            kind,
            categoryId,
            short,
            description,
            price,
            sale: sale || null,
            stock,
            images: [...images, ...pics.map((x) => file(x.id))],
            published: !!published,
            featured: !!featured,
            archived: p.archived || false,
            details: { ...details, custom: !!custom },
          },
    );
  };
  return (
    <Form disabled={busy} save={save}>
      <h2>{category ? "Category" : "Product"}</h2>
      <Field name="name" label="Name" defaultValue={p.name} />
      {category ? (
        <>
          <Field
            name="rank"
            label="Rank"
            type="number"
            defaultValue={p.rank || 0}
          />
          <Field
            name="cover"
            label="Cover image path"
            defaultValue={p.cover}
            optional
          />
          <Field
            name="parent"
            label="Parent"
            optional
            options={[
              "",
              ...all.categories
                .filter((c) => c.id !== p.id)
                .map((c) => ({ label: c.name, value: c.id })),
            ]}
            defaultValue={p.parent || ""}
          />
          <Field
            type="checkbox"
            label="Active"
            name="active"
            defaultChecked={p.active ?? true}
          />
        </>
      ) : (
        <>
          <Field
            name="categoryId"
            label="Category"
            options={all.categories.map((c) => ({
              value: c.id,
              label: c.name,
            }))}
            defaultValue={p.categoryId}
          />
          <Field
            name="kind"
            label="Type"
            options={[
              "Ready-made",
              "Original",
              "Made-to-order",
              "Customisable",
              "Custom",
            ]}
            defaultValue={p.kind}
          />
          {[
            "short",
            "description",
            "price",
            "sale",
            "stock",
            "size",
            "colours",
            "materials",
            "care",
            "variants",
            "days",
            "delivery",
            "threshold",
          ].map((k) => (
            <Field
              label={
                {
                  short: "Short description",
                  description: "Detailed description",
                  variants: "Variants separated by commas",
                  days: "Preparation days",
                  threshold: "Low stock alert",
                }[k] || k
              }
              type={
                ["stock", "price", "sale", "days", "threshold"].includes(k)
                  ? "number"
                  : k === "description"
                    ? "textarea"
                    : "text"
              }
              key={k}
              name={k}
              defaultValue={p[k] ?? p.details?.[k]}
              optional={
                !["short", "description", "price", "stock", "days"].includes(k)
              }
            />
          ))}
          {["published", "featured", "custom"].map((k) => (
            <Field
              key={k}
              type="checkbox"
              name={k}
              label={k}
              defaultChecked={p[k] ?? p.details?.[k]}
            />
          ))}
          {images.map((s, i) => (
            <div className="row" key={s}>
              <img width="60" src={s} alt="Gallery" />
              <button
                type="button"
                onClick={() => update([s, ...images.filter((x) => x !== s)])}
              >
                {i ? "Make primary" : "Primary"}
              </button>
              <button
                type="button"
                onClick={() => update(images.filter((x) => x !== s))}
              >
                Remove
              </button>
            </div>
          ))}
          <Upload
            purpose="product"
            max={12}
            ids={pics}
            change={set}
            onBusy={lock}
          />
        </>
      )}
    </Form>
  );
}
function Config({ tab, run }) {
  const { cfg } = useShop(),
    names =
      tab === "Settings"
        ? ["accounts", "maintenance", "pause"]
        : tab === "Coupons"
          ? ["coupons"]
          : tab === "Delivery"
            ? ["zones", "wrapFee"]
            : [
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
  const schemas = {
    accounts: ["method", "title", "number", "bank", "iban", "instructions"],
    zones: ["city", "province", "national", "blocked", "fee", "freeAt"],
    coupons: [
      "code",
      "min",
      "percent",
      "fixed",
      "category",
      "limit",
      "expires",
      "disabled",
    ],
  };
  const [lists, change] = useState(() =>
    Object.fromEntries(Object.keys(schemas).map((k) => [k, cfg[k] || []])),
  );
  const { categories } = useShop();
  const bool = ["disabled", "national", "blocked"];
  const numeric = ["fee", "freeAt", "min", "fixed", "percent", "limit"];
  return (
    <Form
      save={async (b) => {
        const value = { ...cfg };
        for (const k of names)
          value[k] = schemas[k]
            ? lists[k].map((row, index) =>
                Object.fromEntries(
                  schemas[k].map((field) => {
                    const key = k + index + field;
                    return [
                      field,
                      bool.includes(field)
                        ? !!b[key]
                        : numeric.includes(field)
                          ? Number(b[key])
                          : b[key],
                    ];
                  }),
                ),
              )
            : ["pause", "maintenance"].includes(k)
              ? !!b[k]
              : b[k];
        await run("site", { value, password: b.password, otp: b.otp });
      }}
    >
      {names.map((k) =>
        schemas[k] ? (
          <section key={k}>
            <h3>{k}</h3>
            {lists[k].map((row, index) => (
              <div
                key={row.localKey || JSON.stringify(row) + index}
                className="box"
              >
                {schemas[k].map((field) => {
                  const options =
                    field === "method"
                      ? ["Easypaisa", "JazzCash", "Bank transfer"]
                      : field === "category"
                        ? [
                            { label: "All categories", value: "" },
                            ...categories.map((c) => ({
                              label: c.name,
                              value: c.id,
                            })),
                          ]
                        : undefined;
                  return (
                    <Field
                      key={field}
                      name={k + index + field}
                      label={
                        {
                          title: "Account title",
                          number: "Account number",
                          freeAt: "Free shipping threshold",
                          min: "Minimum spend",
                          limit: "Redemption limit",
                          national: "National default",
                          fixed: "Fixed discount",
                          percent: "Percentage discount",
                        }[field] || field
                      }
                      options={options}
                      type={
                        bool.includes(field)
                          ? "checkbox"
                          : numeric.includes(field)
                            ? "number"
                            : field === "expires"
                              ? "date"
                              : "text"
                      }
                      optional={
                        !["method", "title", "number", "fee", "code"].includes(
                          field,
                        )
                      }
                      min={numeric.includes(field) ? 0 : undefined}
                      defaultValue={
                        bool.includes(field) ? undefined : row[field]
                      }
                      defaultChecked={
                        bool.includes(field) ? row[field] : undefined
                      }
                    />
                  );
                })}
                <button
                  type="button"
                  className="under"
                  onClick={() =>
                    change({
                      ...lists,
                      [k]: lists[k].filter((_, i) => i !== index),
                    })
                  }
                >
                  Remove row
                </button>
              </div>
            ))}
            <button
              type="button"
              className="under"
              onClick={() =>
                change({
                  ...lists,
                  [k]: [...lists[k], { localKey: Date.now() }],
                })
              }
            >
              + Add {k.slice(0, -1)}
            </button>
          </section>
        ) : ["maintenance", "pause"].includes(k) ? (
          <Field
            key={k}
            type="checkbox"
            name={k}
            label={k === "pause" ? "Pause custom orders" : "Maintenance mode"}
            defaultChecked={cfg[k]}
          />
        ) : (
          <div key={k}>
            <Field
              label={k}
              type="textarea"
              name={k}
              optional
              defaultValue={
                schemas[k] ? JSON.stringify(cfg[k] || [], null, 2) : cfg[k]
              }
            />
            {schemas[k] && <small>JSON example {schemas[k]}</small>}
          </div>
        ),
      )}
      {tab === "Settings" && (
        <>
          <Field
            name="password"
            label="Password for account changes"
            type="password"
            optional
          />
          <Field label="Authenticator code" name="otp" optional />
        </>
      )}
    </Form>
  );
}
function Order({ o, run }) {
  const p = o.payments[0],
    review = o.hold.status === "Review";
  const choices = o.deleted
    ? ["Restore", "Purge"]
    : review
      ? ["Verify", "Request correction", "Hold", "Reject", "Cancel", "Resolve"]
      : [
            "Confirmed",
            "In preparation",
            "In production",
            "Ready for dispatch",
            "Dispatched",
          ].includes(o.status)
        ? [
            ...{
              Confirmed: ["In preparation", "In production"],
              "In production": ["Ready for dispatch"],
              "In preparation": ["Ready for dispatch"],
              "Ready for dispatch": ["Dispatched"],
              Dispatched: ["Delivered"],
            }[o.status],
            "Refund",
            "Resolve",
          ]
        : [
            "Delete",
            "Resolve",
            ...(o.status === "Delivered" ? ["Refund"] : []),
          ];
  return (
    <>
      <h2>Invoice AM-{o.number}</h2>
      <p>
        {o.status} · {day(o.created)}
      </p>
      <p>{Object.values(o.hold.delivery).join(" · ")}</p>
      <Summary h={o.hold} />
      <p>
        {o.courier} {o.tracking}
      </p>
      <button className="under" onClick={() => window.print()}>
        Print / Save PDF
      </button>
      <div className="private">
        {o.payments.map((x) => (
          <div className="box" key={x.id}>
            <p>
              {x.method} · {x.reference} · {x.status} · {day(x.created)}
            </p>
            <a target="_blank" rel="noreferrer" href={file(x.fileId)}>
              <img
                width="150"
                src={file(x.fileId)}
                alt="Open private receipt"
              />
            </a>
          </div>
        ))}
        <Form
          title="Apply action"
          save={async (b) => {
            if (
              ["Delete", "Purge", "Refund", "Verify", "Cancel"].includes(
                b.action,
              ) &&
              !confirm(b.action + " order AM-" + o.number + "?")
            )
              return;
            await run("orders/" + o.id, {
              ...b,
              confirmed: !!b.confirmed,
              restock: !!b.restock,
            });
          }}
        >
          <Field name="action" label="Action" options={choices} />
          {p?.status === "Duplicate flagged" && (
            <p role="alert">
              Potential duplicate. Check previous credits before verification.
            </p>
          )}
          <Field name="note" label="Reason or customer note" optional />
          <Field
            name="amount"
            type="number"
            label="Actual verified or refunded PKR"
            optional
          />
          <Field name="reference" label="Refund reference" optional />
          <Field
            type="checkbox"
            name="confirmed"
            label="I checked the receiving account and verified this decision"
          />
          <Field
            type="checkbox"
            name="restock"
            label="Return eligible stock after full refund"
          />
          <Field name="courier" label="Courier" optional />
          <Field name="tracking" label="Tracking number" optional />
        </Form>
      </div>
    </>
  );
}
function Analytics({ orders, users, products, requests }) {
  const { all } = useShop();
  const best = [...products]
    .filter((p) => p.sold > 0)
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);
  const growth = {};
  users
    .filter((x) => !x.admin)
    .forEach((u) => {
      const m = day(u.created).slice(0, 7);
      growth[m] = (growth[m] || 0) + 1;
    });
  const [group, by] = useState("Daily");
  const paid = orders.filter((o) => o.payments.some((x) => x.credit)),
    net = (o) => o.hold.total - o.refunds.reduce((s, x) => s + x.amount, 0),
    series = {};
  for (const o of paid) {
    const d = new Date(o.created);
    if (group === "Weekly") d.setUTCDate(d.getUTCDate() - d.getUTCDay());
    const date = day(d).slice(0, group === "Monthly" ? 7 : 10);
    series[date] = (series[date] || 0) + net(o);
  }
  const stats = {
    "Net sales": money(paid.reduce((s, o) => s + net(o), 0)),
    Orders: orders.length,
    "Pending payments": orders.filter((o) => o.hold.status === "Review").length,
    Customers: users.filter((u) => !u.admin).length,
    "Custom requests": requests.length,
    "Active pieces": products.filter((p) => p.published && !p.archived).length,
    "Low stock": products.filter(
      (p) => p.available <= Number(p.details.threshold || 2),
    ).length,
    Refunds: money(paid.reduce((v, o) => v + o.hold.total - net(o), 0)),
  };
  for (const o of orders) stats[o.status] = (stats[o.status] || 0) + 1;
  return (
    <>
      <div className="stats">
        {Object.entries(stats).map(([k, v]) => (
          <div key={k} className="box">
            {k}
            <h3>{v}</h3>
          </div>
        ))}
      </div>
      <h3>Net sales by order date</h3>
      <select onChange={(e) => by(e.target.value)}>
        {["Daily", "Weekly", "Monthly"].map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
      {paid.length ? (
        <ResponsiveContainer width="100%" height={190}>
          <LineChart
            data={Object.keys(series)
              .sort()
              .map((date) => ({ date, PKR: series[date] }))}
          >
            <XAxis dataKey="date" />
            <Tooltip />
            <Line stroke="#a6233a" dataKey="PKR" />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <p>No verified sales for this period.</p>
      )}
      <details>
        <summary>Best sellers and category totals · all time</summary>
        {best.map((p) => (
          <p key={p.id}>
            {p.name} · {p.sold} sold
          </p>
        ))}
        {all.categories.map((c) => (
          <p key={c.id}>
            {c.name} ·{" "}
            {products
              .filter((p) => p.categoryId === c.id)
              .reduce((sum, p) => sum + p.sold, 0)}{" "}
            sold
          </p>
        ))}
      </details>
      <details>
        <summary>New customers per month</summary>
        {Object.entries(growth).map(([k, v]) => (
          <p key={k}>
            {k} · {v}
          </p>
        ))}
      </details>
      <h3>Latest orders</h3>
    </>
  );
}
function Panel({ data }) {
  const { all, refresh, say, logout } = useShop(),
    [tab, set] = useState(tabs[0]),
    [item, open] = useState(null),
    [q, query] = useState(""),
    [page, num] = useState(0),
    [from, start] = useState(""),
    [until, end] = useState(""),
    [report, choose] = useState("Orders");
  const run = async (url, b) => {
    await post("/admin/" + url, b);
    open(null);
    say("Saved");
    await refresh();
  };
  const date = (x) =>
    (!from || day(x.created) >= from) && (!until || day(x.created) <= until);
  const orders = data.orders.filter(date),
    events = data.events.filter(date),
    requests = data.requests.filter(date),
    users = data.users.filter(date),
    products = all.products;
  const type = tab === "Reports" ? report : tab;
  const rows =
    {
      Inventory: products,
      Products: products,
      Categories: all.categories,
      Customers: users,
      "Custom requests": requests,
      Quotations: requests.filter((x) => x.quotes.length),
      Reviews: events.filter((x) => x.kind === "Review"),
      Notifications: events.filter((x) =>
        [
          "Support",
          "Dispute",
          "Deletion request",
          "Message",
          "Newsletter",
        ].includes(x.kind),
      ),
      "Activity logs": events.filter((x) => x.kind === "Audit"),
      "Recycle Bin": orders.filter((x) => x.deleted),
      "Payment verification": orders.filter(
        (x) => !x.deleted && x.hold.status === "Review",
      ),
      Refunds: orders.filter(
        (x) => x.refunds.length || x.hold.status === "Sold",
      ),
      Revenue: orders.filter((x) => x.payments.some((p) => p.credit)),
      Payments: orders.flatMap((x) => x.payments),
      Sales: orders.filter((x) => x.payments.some((p) => p.credit)),
    }[type] || orders.filter((x) => !x.deleted);
  const filtered = rows.filter((x) =>
    JSON.stringify(x).toLowerCase().includes(q.toLowerCase()),
  );
  const category = type === "Categories",
    catalog = ["Inventory", "Products", "Categories"].includes(type);
  const select = (t) => {
    num(0);
    set(t);
    query("");
    open(null);
  };
  const actions = (b) =>
    run("catalog/" + (category ? "category" : "product"), b).catch((e) =>
      say(error(e)),
    );
  const exports = async (format) => {
    const table = filtered.map((x) => ({
      ID: x.number || x.id,
      Record: x.name || x.email || x.reference || x.kind,
      Date: x.created ? day(x.created) : "",
      Status: x.status || "",
      PKR: x.hold?.total ?? x.price ?? "",
      Refunded: x.refunds?.reduce((s, i) => s + i.amount, 0) || 0,
      Stock: x.stock ?? "",
      Net: x.payments?.some((p) => p.credit)
        ? x.hold.total - x.refunds.reduce((s, f) => s + f.amount, 0)
        : "",
      Reference: x.reference || "",
      Method: x.method || "",
    }));
    if (!table.length) return say("No matching records");
    const { download } = await import("./reports");
    const url = URL.createObjectURL(await download(table, format));
    const a = document.createElement("a");
    a.href = url;
    a.download = type + "." + format;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };
  return (
    <div className="admin">
      <div className="rail">
        {tabs.map((t) => (
          <button
            className={tab === t ? "active" : ""}
            key={t}
            onClick={() => select(t)}
          >
            {t}
          </button>
        ))}
        <button onClick={logout}>Logout</button>
      </div>
      <main>
        <h2>{tab}</h2>
        {["Website content", "Settings", "Coupons", "Delivery"].includes(
          tab,
        ) ? (
          <Config key={tab} tab={tab} run={run} />
        ) : (
          <>
            <div className="filters">
              <input
                placeholder="Search records"
                value={q}
                onChange={(e) => {
                  query(e.target.value);
                  num(0);
                }}
              />
              <input
                type="date"
                aria-label="From"
                onChange={(e) => {
                  start(e.target.value);
                  num(0);
                }}
              />
              <input
                type="date"
                aria-label="Until"
                onChange={(e) => {
                  end(e.target.value);
                  num(0);
                }}
              />
            </div>
            {tab === "Overview" && (
              <Analytics {...{ orders, users, products, requests, events }} />
            )}
            {tab === "Reports" && (
              <div className="chips">
                <select
                  onChange={(e) => {
                    choose(e.target.value);
                    num(0);
                  }}
                >
                  {[
                    "Orders",
                    "Revenue",
                    "Sales",
                    "Payments",
                    "Inventory",
                    "Customers",
                    "Custom requests",
                    "Refunds",
                  ].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
                {["csv", "xlsx", "pdf"].map((x) => (
                  <button onClick={() => exports(x)} key={x}>
                    Export {x}
                  </button>
                ))}
              </div>
            )}
            {catalog && (
              <button className="btn" onClick={() => open({})}>
                Add {category ? "category" : "product"}
              </button>
            )}
            {!filtered.length && <p>No records match.</p>}
            {filtered.slice(page * 10, page * 10 + 10).map((x) => (
              <div className="box between" key={x.id}>
                <div>
                  <b>
                    {x.number ? "AM-" + x.number + " · " : ""}
                    {x.name || x.email || x.kind || x.reference}
                  </b>
                  <p>
                    {x.status} {x.created && day(x.created)}{" "}
                    {x.hold && money(x.hold.total)}{" "}
                    {x.stock != null && x.available + " available / " + x.stock}
                  </p>
                  {x.data && <p>{x.data.text || x.data.action || x.subject}</p>}
                </div>
                <div className="row">
                  {x.quotes ? (
                    <Link to={"/request/" + x.id}>Open request ↗</Link>
                  ) : (
                    <button className="under" onClick={() => open(x)}>
                      {catalog ? "Edit" : "View"}
                    </button>
                  )}
                  {catalog && (
                    <>
                      {!category && (
                        <button
                          onClick={() =>
                            actions({ ...x, archived: !x.archived })
                          }
                        >
                          {x.archived ? "Restore" : "Archive"}
                        </button>
                      )}
                      <button
                        onClick={() =>
                          confirm("Delete this record?") &&
                          actions({ id: x.id, remove: true })
                        }
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
            <div className="row">
              <button disabled={!page} onClick={() => num(page - 1)}>
                Previous
              </button>
              {page + 1}
              <button
                disabled={(page + 1) * 10 >= filtered.length}
                onClick={() => num(page + 1)}
              >
                Next
              </button>
            </div>
            {item && (
              <Dialog close={() => open(null)}>
                {catalog ? (
                  <Catalog category={category} item={item} run={run} />
                ) : item.hold ? (
                  <Order o={item} run={run} />
                ) : (
                  <>
                    <h3>{item.name || item.kind}</h3>
                    <pre>{JSON.stringify(item, null, 2)}</pre>
                    {item.data?.image && (
                      <img src={file(item.data.image)} alt="Attachment" />
                    )}
                    {type === "Customers" && !item.admin && (
                      <>
                        <Form
                          save={() =>
                            run("customer/" + item.id, {
                              suspended: !item.suspended,
                            })
                          }
                          title={item.suspended ? "Reactivate" : "Suspend"}
                        />
                        {orders
                          .filter((o) => o.userId === item.id)
                          .map((o) => (
                            <p key={o.id}>
                              AM-{o.number} · {money(o.hold.total)}
                            </p>
                          ))}
                      </>
                    )}
                    {type === "Reviews" && (
                      <Form save={(b) => run("review/" + item.id, b)}>
                        <Field
                          name="approved"
                          type="checkbox"
                          label="Publish"
                        />
                        <Field name="reply" label="Reply" optional />
                      </Form>
                    )}
                  </>
                )}
              </Dialog>
            )}
          </>
        )}
      </main>
    </div>
  );
}
export default function Admin() {
  return <Remote url="/admin/data">{(data) => <Panel data={data} />}</Remote>;
}
