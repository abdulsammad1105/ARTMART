import { useEffect, useState, useReducer, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  QueryClientProvider,
  QueryClient,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  ShoppingBag,
  Menu,
  Heart,
  UserRound,
  Search,
  ArrowUpRight,
  Flower2,
  ArrowRight,
  Eye,
} from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import {
  Context,
  useShop,
  Dialog,
  Page,
  get,
  post,
  money,
  Field,
  Form,
} from "./shared";
import {
  Cart,
  Checkout,
  Payment,
  Request,
  Quotation,
  Account,
  Track,
  Login,
  Support,
} from "./pages";
import "./style.css";
const Admin = lazy(() => import("./Admin"));
const client = new QueryClient({
  defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
});
const info = {
  about: "Our studio",
  shipping: "Shipping",
  returns: "Returns & refunds",
  privacy: "Privacy",
  terms: "Terms & conditions",
  faq: "FAQs",
  policy: "Custom order policy",
};
const copy = {
  about:
    "ARTMART is a collection of handmade flowers, crochet, paintings, drawings and custom pieces from Pakistan.",
  shipping:
    "Choose your city at checkout to see availability and delivery charges before paying.",
  returns:
    "Open your order tracking page to request cancellation or a refund. Include the reason for your request.",
  privacy:
    "Order details are used for fulfilment. Hide unrelated balances and account details on your payment screenshot.",
  terms:
    "Full advance payment is required. Orders enter production after manual verification.",
  faq: "Can I request a design without a photograph? Yes. Describe your idea in the custom order form.",
  policy:
    "A custom enquiry is free. Review the quotation, specifications and preparation time before paying.",
};
const read = (k) => JSON.parse(localStorage.getItem(k) || "[]");
function Site() {
  const qc = useQueryClient(),
    loc = useLocation(),
    go = useNavigate();
  const [modal, show] = useState(""),
    [toast, say] = useState(""),
    [guest, setGuest] = useReducer((s, p) => ({ ...s, ...p }), {
      cart: read("cart"),
      wishlist: read("wishlist"),
    });
  const me = useQuery({ queryKey: ["me"], queryFn: () => get("/me") });
  const shop = useQuery({
    queryKey: ["store"],
    queryFn: () => get("/store"),
    enabled: me.isSuccess,
  });
  const user = me.data;
  useEffect(() => {
    show("");
    window.scrollTo(0, 0);
  }, [loc]);
  useEffect(() => {
    if (!toast) return;
    const time = setTimeout(() => say(""), 3000);
    return () => clearTimeout(time);
  }, [toast]);
  const refresh = () => qc.invalidateQueries();
  async function save(patch) {
    if (user) {
      await post("/profile", patch);
      qc.setQueryData(["me"], { ...user, ...patch });
    } else {
      setGuest(patch);
      for (const k in patch) localStorage.setItem(k, JSON.stringify(patch[k]));
    }
  }
  async function signed() {
    const u = await get("/me");
    if (u && !u.admin) {
      let merged = [...u.cart];
      for (const row of guest.cart) {
        const found = merged.find(
          (i) => i.id === row.id && i.variant === row.variant,
        );
        if (found) found.qty = Math.min(100, found.qty + row.qty);
        else merged.push(row);
      }
      await post("/profile", {
        cart: merged,
        wishlist: [...new Set([...u.wishlist, ...guest.wishlist])],
      });
      for (const k of ["cart", "wishlist"]) localStorage.removeItem(k);
      setGuest({ cart: [], wishlist: [] });
    }
    qc.clear();
    window.location.assign(u?.admin ? "/admin" : "/account");
  }
  async function logout() {
    await post("/auth/logout");
    qc.clear();
    window.location.assign("/");
  }
  if (me.error || shop.error)
    return (
      <main className="page">
        Unable to reach the studio. <button onClick={refresh}>Retry</button>
      </main>
    );
  if (!shop.data || me.isPending)
    return <div className="page animate-pulse">Opening the studio…</div>;
  const { cfg, demo } = shop.data,
    products = shop.data.products.filter(
      (p) =>
        p.published &&
        !p.archived &&
        shop.data.categories.some((c) => c.active && p.categoryId === c.id),
    ),
    categories = shop.data.categories.filter((c) => c.active);
  const { cart, wishlist } = user || guest;
  async function add(p, qty = 1, variant = "", buy = false) {
    const existing = cart.find((i) => i.id === p.id && i.variant === variant);
    if (
      cart.filter((i) => i.id === p.id).reduce((n, i) => n + i.qty, 0) + qty >
      p.available
    )
      return say("Not enough available pieces");
    await save({
      cart: existing
        ? cart.map((i) => (i === existing ? { ...i, qty: i.qty + qty } : i))
        : [...cart, { id: p.id, qty, variant }],
    });
    if (buy) go("/checkout");
    else show("bag");
  }
  const wish = (id) =>
    save({
      wishlist: wishlist.includes(id)
        ? wishlist.filter((x) => x !== id)
        : [...wishlist, id],
    });
  const links = (
    <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/shop">Shop</NavLink>
      <NavLink to="/collections">Collections</NavLink>
      <NavLink to="/custom">Custom orders</NavLink>
      <NavLink to="/about">Our studio</NavLink>
    </>
  );
  const account = user ? (user.admin ? "/admin" : "/account") : "/login";
  if (cfg.maintenance && !user?.admin && !loc.pathname.includes("login"))
    return (
      <Page title="Studio maintenance">
        <Link to="/admin/login">Admin login</Link>
      </Page>
    );
  return (
    <Context.Provider
      value={{
        ...shop.data,
        products,
        categories,
        user,
        cart,
        wishlist,
        save,
        wish,
        add,
        show,
        say,
        refresh,
        logout,
        signed,
        all: shop.data,
      }}
    >
      {cfg.announcement && <div className="notice">{cfg.announcement}</div>}
      <header>
        <div className="wrap bar">
          <button
            className="mobile"
            onClick={() => show("menu")}
            aria-label="Menu"
          >
            <Menu />
          </button>
          <Link className="brand" to="/">
            {cfg.logo ? (
              <img src={cfg.logo} alt="ARTMART" width="120" />
            ) : (
              <>
                ARTMART <span>✿</span>
              </>
            )}
          </Link>
          <nav>{links}</nav>
          <div className="icons">
            <Link aria-label="Search" to="/search">
              <Search />
            </Link>
            <Link className="desk" aria-label="Wishlist" to="/wishlist">
              <Heart />
            </Link>
            <Link className="desk" aria-label="Account" to={account}>
              <UserRound />
            </Link>
            <button
              className="bag"
              aria-label="Bag"
              onClick={() => show("bag")}
            >
              <ShoppingBag />
              <b>{cart.reduce((s, i) => s + i.qty, 0)}</b>
            </button>
          </div>
        </div>
      </header>
      {modal && (
        <Dialog side={typeof modal === "string"} close={() => show("")}>
          {modal === "menu" ? (
            <div className="menu">
              <h2>{user?.name || "ARTMART"}</h2>
              {links}
              <details>
                <summary>Browse categories</summary>
                <Cats />
              </details>
              <Link to="/wishlist">Wishlist</Link>
              <Link to={account}>{user ? "Dashboard" : "Login"}</Link>
              {!user && <Link to="/register">Register</Link>}
              <Link to="/track">Track order</Link>
              <Link to="/contact">Contact</Link>
              {user && <button onClick={logout}>Sign out</button>}
            </div>
          ) : modal === "bag" ? (
            <Cart drawer />
          ) : (
            <Product quick={modal} />
          )}
        </Dialog>
      )}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
      <Suspense fallback={<div className="page">Loading…</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          {["shop", "collections", "search", "wishlist"].map((p) => (
            <Route key={p} path={"/" + p} element={<Shop key={p} mode={p} />} />
          ))}
          <Route path="/products/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/pay/:id" element={<Payment />} />
          <Route path="/track/:id?" element={<Track />} />
          <Route path="/custom" element={<Request />} />
          <Route path="/request/:id" element={<Quotation />} />
          <Route
            path="/account"
            element={user ? <Account /> : <Login mode="login" />}
          />
          {[
            "login",
            "register",
            "forgot",
            "verify",
            "reset",
            "admin/login",
          ].map((p) => (
            <Route
              key={p}
              path={"/" + p}
              element={<Login key={p} mode={p} />}
            />
          ))}
          <Route
            path="/admin/*"
            element={user?.admin ? <Admin /> : <Login mode="admin/login" />}
          />
          <Route path="/contact" element={<Support />} />
          {Object.entries(info).map(([key, title]) => (
            <Route
              key={key}
              path={"/" + key}
              element={
                <Page title={title}>
                  <p className="whitespace-pre-line">{cfg[key] || copy[key]}</p>
                </Page>
              }
            />
          ))}
          <Route
            path="*"
            element={
              <Page title="Page not found">
                <Link to="/">Return to the studio</Link>
              </Page>
            }
          />
        </Routes>
      </Suspense>
      <footer>
        <div className="wrap foot">
          <div>
            <Link className="brand" to="/">
              ARTMART ✿
            </Link>
            <p>
              {demo ? "Test store · No real transfers" : "Handmade in Pakistan"}
            </p>
            <p>{cfg.contact}</p>
            {cfg.social?.startsWith("https://") && (
              <a href={cfg.social}>Social</a>
            )}
          </div>
          <div>
            {Object.entries(info).map(([k, v]) => (
              <Link key={k} to={"/" + k}>
                {v}
              </Link>
            ))}
          </div>
          <div>
            <Link to="/contact">Contact us</Link>
            <Link to="/track">Track order</Link>
            <Link to={account}>{user ? "My account" : "Log in"}</Link>
            {user ? (
              <button onClick={logout}>Sign out</button>
            ) : (
              <Link to="/register">Register</Link>
            )}
            <p>Easypaisa · JazzCash · Bank transfer</p>
          </div>
          <div>
            <h3>Studio letters</h3>
            <Form
              title="Update subscription"
              save={async (b) => {
                await post("/feedback", b);
                say("Preference saved");
              }}
            >
              <Field name="email" type="email" label="Email" />
              <Field
                name="kind"
                label="Preference"
                options={["Newsletter", "Unsubscribe"]}
              />
            </Form>
          </div>
        </div>
        <div className="wrap">
          © ARTMART ·{" "}
          <button onClick={() => window.scrollTo(0, 0)}>Back to top ↑</button>
        </div>
      </footer>
    </Context.Provider>
  );
}
function Cats() {
  const { categories } = useShop();
  return (
    <div className="chips">
      {categories.map((c) => (
        <Link key={c.id} to={"/shop?category=" + c.id}>
          {c.name}
        </Link>
      ))}
    </div>
  );
}
function Home() {
  const { products, cfg, reviews } = useShop(),
    [tab, set] = useState(0);
  const sections = [
    products.filter((p) => p.featured),
    products,
    [...products].filter((p) => p.sold).sort((a, b) => b.sold - a.sold),
  ];
  return (
    <main>
      <section className="hero">
        <div className="wrap heroIn">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="eyebrow">
              <Flower2 size={17} /> Handmade in Pakistan
            </div>
            <h1>
              {cfg.heading || (
                <>
                  Little things,
                  <br />
                  <em>made with love.</em>
                </>
              )}
            </h1>
            <p>
              {cfg.description ||
                "Hand-tied bouquets, original paintings and tiny crochet companions. Find a piece that feels like them."}
            </p>
            <div className="row">
              <Link className="btn" to="/shop">
                Shop the collection <ArrowUpRight size={18} />
              </Link>
              <Link className="under" to="/custom">
                Create your own
              </Link>
            </div>
          </motion.div>
          <div className="art">
            <i>✦</i>
            <img src={cfg.banner || "/bouquet.svg"} alt="Handmade collection" />
            <span>
              Made by
              <br />
              hand ♡
            </span>
            <b>✧</b>
          </div>
        </div>
      </section>
      <div className="wrap collection">
        <div className="between">
          <h2>{["Studio favourites", "New arrivals", "Best sellers"][tab]}</h2>
          <Link to="/shop">View all ↗</Link>
        </div>
        <div className="tabs">
          {["Featured", "New arrivals", "Best sellers"].map((s, i) => (
            <button
              className={i === tab ? "active" : ""}
              key={s}
              onClick={() => set(i)}
            >
              {s}
            </button>
          ))}
        </div>
        <Grid items={sections[tab].slice(0, 6)} />
        <h2>Shop by category</h2>
        <Cats />
        <aside>
          <Flower2 size={42} />
          <h2>
            Something just for <em>you.</em>
          </h2>
          <p>
            Share a colour, a memory or a sketch. We’ll send you a quote before
            you pay.
          </p>
          <Link to="/custom" className="btn">
            Request a custom piece <ArrowRight size={16} />
          </Link>
        </aside>
        {!!reviews.length && <h2>Notes from buyers</h2>}
        {reviews.slice(0, 3).map((r) => (
          <p key={r.id}>
            {r.data.rating} ★ {r.data.text}
          </p>
        ))}
      </div>
    </main>
  );
}
function Grid({ items }) {
  const { wish, wishlist, show, add } = useShop();
  return (
    <div className="cards">
      {!items.length && <p>No pieces here yet.</p>}
      {items.map((p) => (
        <article key={p.id}>
          <div className="picture">
            <Link to={"/products/" + p.id}>
              <img loading="lazy" src={p.images[0]} alt={p.name} />
            </Link>
            <button aria-label="Save" onClick={() => wish(p.id)}>
              <Heart
                size={19}
                fill={wishlist.includes(p.id) ? "currentColor" : "none"}
              />
            </button>
            <button
              className="eye"
              aria-label="Quick view"
              onClick={() => show(p)}
            >
              <Eye size={18} />
            </button>
          </div>
          <div className="between">
            <Link to={"/products/" + p.id}>
              <h3>{p.name}</h3>
            </Link>
            {p.available > 0 && p.kind !== "Custom" && (
              <button
                aria-label="Add to bag"
                onClick={() => (p.details.variants ? show(p) : add(p))}
              >
                <ShoppingBag size={19} />
              </button>
            )}
          </div>
          <span>
            {p.sale && <s>{money(p.price)}</s>} {money(p.sale || p.price)} ·{" "}
            {p.kind === "Custom"
              ? "Custom"
              : p.available
                ? p.kind
                : p.stock
                  ? "Reserved"
                  : "Sold out"}
          </span>
        </article>
      ))}
    </div>
  );
}
function Shop({ mode }) {
  const { products, categories, wishlist } = useShop(),
    [q, set] = useState(""),
    [term, search] = useState(""),
    [params, update] = useSearchParams(),
    [sort, order] = useState("Newest"),
    [filter, filt] = useState("All"),
    [limit, more] = useState(9),
    [min, lo] = useState(""),
    [max, hi] = useState("");
  useEffect(() => {
    const t = setTimeout(() => search(q), 220);
    return () => clearTimeout(t);
  }, [q]);
  const cat = params.get("category"),
    cost = (p) => p.sale || p.price;
  const list = products.filter(
    (p) =>
      (mode !== "wishlist" || wishlist.includes(p.id)) &&
      (!cat ||
        p.categoryId === cat ||
        categories.find((c) => c.id === p.categoryId)?.parent === cat) &&
      p.name.toLowerCase().includes(term.toLowerCase()) &&
      cost(p) >= Number(min) &&
      (!max || cost(p) <= Number(max)) &&
      (filter === "All" ||
        (filter === "Available" ? p.available > 0 : p.details.custom)),
  );
  if (sort !== "Newest")
    list.sort((a, b) =>
      sort === "Popular"
        ? b.sold - a.sold
        : sort === "Lowest"
          ? cost(a) - cost(b)
          : cost(b) - cost(a),
    );
  return (
    <Page
      title={
        {
          wishlist: "Wishlist",
          search: "Search",
          collections: "Collections",
          shop: "Shop all pieces",
        }[mode]
      }
      wide
    >
      {mode === "collections" && <Cats />}
      <div className="filters">
        <input
          placeholder="Search artwork"
          aria-label="Search"
          autoFocus={mode === "search"}
          value={q}
          onChange={(e) => set(e.target.value)}
          list="names"
        />
        <datalist id="names">
          {products.map((p) => (
            <option key={p.id}>{p.name}</option>
          ))}
        </datalist>
        <select
          aria-label="Category"
          value={cat || ""}
          onChange={(e) => update({ category: e.target.value })}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          placeholder="Min Rs."
          aria-label="Minimum"
          type="number"
          value={min}
          onChange={(e) => lo(e.target.value)}
        />
        <input
          placeholder="Max Rs."
          aria-label="Maximum"
          type="number"
          value={max}
          onChange={(e) => hi(e.target.value)}
        />
        <select
          aria-label="Availability"
          value={filter}
          onChange={(e) => filt(e.target.value)}
        >
          {["All", "Available", "Customisable"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <select
          aria-label="Sort"
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          {["Newest", "Popular", "Lowest", "Highest"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <button
          onClick={() => {
            update({});
            set("");
            lo("");
            hi("");
            filt("All");
            order("Newest");
          }}
        >
          Clear
        </button>
      </div>
      <Grid items={list.slice(0, limit)} />
      {limit < list.length && (
        <button onClick={() => more(limit + 9)}>Load more</button>
      )}
    </Page>
  );
}
function Product({ quick }) {
  const { products, add, wish, reviews, categories, say } = useShop(),
    { id } = useParams(),
    p = quick || products.find((x) => x.id === id);
  const [photo, set] = useState(0),
    [zoom, toggle] = useState(false);
  useEffect(() => {
    if (id) {
      set(0);
      localStorage.setItem(
        "recent",
        JSON.stringify(
          [id, ...read("recent").filter((i) => i !== id)].slice(0, 6),
        ),
      );
    }
  }, [id]);
  useEffect(() => {
    if (!p || quick) return;
    document.title = p.name + " · ARTMART";
    const meta = document.querySelector("meta[name=description]"),
      og = document.querySelector('meta[property="og:title"]'),
      old = meta.content;
    meta.content = p.short;
    og.content = p.name;
    const node = document.createElement("script");
    node.type = "application/ld+json";
    node.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      sku: p.sku,
      name: p.name,
      description: p.description,
      image: p.images.map((x) => new URL(x, location.origin).href),
      offers: {
        "@type": "Offer",
        priceCurrency: "PKR",
        price: p.sale || p.price,
        availability: p.available
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      },
    });
    document.head.appendChild(node);
    return () => {
      node.remove();
      meta.content = old;
      og.content = "ARTMART";
    };
  }, [p, quick]);
  if (!p) return <Page title="Piece unavailable" />;
  const d = p.details;
  return (
    <div className={quick ? "" : "page"}>
      <div className={quick ? "" : "two"}>
        <div>
          <div
            className="picture"
            onTouchStart={(e) =>
              (e.currentTarget.dataset.x = e.touches[0].clientX)
            }
            onTouchEnd={(e) => {
              const delta =
                e.currentTarget.dataset.x - e.changedTouches[0].clientX;
              if (Math.abs(delta) > 40)
                set(
                  (photo + Math.sign(delta) + p.images.length) %
                    p.images.length,
                );
            }}
          >
            <img
              style={{ transform: zoom ? "scale(1.7)" : "" }}
              onClick={() => toggle(!zoom)}
              src={p.images[photo] || p.images[0]}
              alt={p.name}
            />
          </div>
          <div className="row">
            {p.images.map((src, i) => (
              <button onClick={() => set(i)} key={src}>
                <img width="58" src={src} alt={"Photo " + (i + 1)} />
              </button>
            ))}
          </div>
        </div>
        <div>
          <small>
            {categories.find((c) => c.id === p.categoryId)?.name} / {p.sku}
          </small>
          <h2>{p.name}</h2>
          <p>{p.short}</p>
          <h3>
            {p.sale && <s>{money(p.price)}</s>} {money(p.sale || p.price)}
          </h3>
          <p>{p.description}</p>
          {["materials", "size", "colours", "care", "days", "delivery"].map(
            (k) =>
              d[k] && (
                <p key={k}>
                  {k === "days" ? "Preparation days" : k} · {d[k]}
                </p>
              ),
          )}
          <p>{p.available} available</p>
          {p.kind !== "Custom" && (
            <form
              className="buy"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.target);
                add(
                  p,
                  Number(data.get("qty")),
                  data.get("variant") || "",
                  e.nativeEvent.submitter.value === "buy",
                );
              }}
            >
              {d.variants && (
                <Field
                  name="variant"
                  label="Option"
                  options={d.variants.split(",").map((x) => x.trim())}
                />
              )}
              <Field
                label="Quantity"
                name="qty"
                type="number"
                min={1}
                max={p.available}
                defaultValue={1}
              />
              <div className="row">
                <button className="btn" disabled={!p.available}>
                  Add to bag
                </button>
                <button value="buy" disabled={!p.available}>
                  Buy now
                </button>
              </div>
            </form>
          )}
          <div className="chips">
            <button onClick={() => wish(p.id)}>♡ Wishlist</button>
            <button
              onClick={async () => {
                await navigator.clipboard.writeText(
                  location.origin + "/products/" + p.id,
                );
                say("Link copied");
              }}
            >
              Share
            </button>
            {(d.custom || p.kind === "Custom") && (
              <Link to={"/custom?product=" + p.id}>Customise</Link>
            )}
          </div>
          {reviews
            .filter((r) => r.subject === p.id)
            .map((r) => (
              <p key={r.id}>
                {r.data.rating} ★ {r.data.text} {r.data.reply}
                {r.data.image && (
                  <img
                    width="100"
                    alt="Review"
                    src={"/api/files/" + r.data.image}
                  />
                )}
              </p>
            ))}
        </div>
      </div>
      {!quick && (
        <>
          <h2>Related pieces</h2>
          <Grid
            items={products.filter(
              (x) => x.id !== id && x.categoryId === p.categoryId,
            )}
          />
          <h2>Recently viewed</h2>
          <Grid
            items={products.filter(
              (x) => x.id !== id && read("recent").includes(x.id),
            )}
          />
        </>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={client}>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <Site />
      </MotionConfig>
    </BrowserRouter>
  </QueryClientProvider>,
);
