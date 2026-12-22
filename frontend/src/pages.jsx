import { useState, useEffect } from "react";
import {
  Link,
  useParams,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Page,
  Form,
  Field,
  Upload,
  useShop,
  get,
  post,
  file,
  error,
  money,
} from "./shared";
export function Remote({ url, children }) {
  const q = useQuery({
    queryKey: [url, location.hash],
    queryFn: () => get(url),
  });
  return q.isPending ? (
    <p className="page animate-pulse">Loading…</p>
  ) : q.error ? (
    <p role="alert" className="page">
      {error(q.error)} <button onClick={() => q.refetch()}>Retry</button>
    </p>
  ) : (
    children(q.data)
  );
}
export function Login({ mode }) {
  const login = mode.endsWith("login"),
    reg = mode === "register",
    verify = mode === "verify",
    reset = mode === "reset";
  const {
      register,
      handleSubmit,
      formState: { isSubmitting },
    } = useForm(),
    [show, toggle] = useState(false),
    [msg, set] = useState(""),
    { signed } = useShop();
  const title = {
    "admin/login": "Admin login",
    login: "Login",
    register: "Register",
    forgot: "Forgot password",
    verify: "Verify email",
    reset: "Reset password",
  }[mode];
  return (
    <Page title={title}>
      <form
        onSubmit={handleSubmit(async (b) => {
          try {
            if (
              b.password &&
              b.confirm !== undefined &&
              b.password !== b.confirm
            )
              throw Error("Passwords must match");
            if (b.email) z.string().email().parse(b.email);
            await post("/auth/" + (login ? "login" : mode), {
              ...b,
              token: location.hash.slice(1),
            });
            if (login || reg) await signed();
            else
              set(
                verify || reset
                  ? "Done. You can sign in."
                  : "If registered, check your email for the link.",
              );
          } catch (e) {
            set(error(e));
          }
        })}
      >
        {reg && (
          <>
            <label>
              Full name
              <input required {...register("name")} />
            </label>
            <label>
              Phone
              <input required {...register("phone")} />
            </label>
          </>
        )}
        {!reset && !verify && (
          <label>
            Email
            <input required type="email" {...register("email")} />
          </label>
        )}
        {(login || reg || reset) && (
          <>
            <label>
              Password
              <input
                required
                type={show ? "text" : "password"}
                minLength={login ? 1 : 10}
                {...register("password")}
              />
            </label>
            {!login && (
              <label>
                Confirm password
                <input
                  required
                  type={show ? "text" : "password"}
                  {...register("confirm")}
                />
              </label>
            )}
            <button type="button" onClick={() => toggle(!show)}>
              {show ? "Hide" : "Show"} password
            </button>
          </>
        )}
        {login && (
          <>
            <label className="inline">
              Remember me
              <input type="checkbox" {...register("remember")} />
            </label>
            {mode === "admin/login" && (
              <label>
                Authenticator code (if enabled)
                <input {...register("otp")} />
              </label>
            )}
          </>
        )}
        {reg && (
          <label className="inline">
            <input type="checkbox" required {...register("terms")} />I accept
            the <Link to="/terms">terms</Link> and{" "}
            <Link to="/privacy">privacy policy</Link>
          </label>
        )}
        <button className="btn" disabled={isSubmitting}>
          {title}
        </button>
        <p role="status">{msg}</p>
      </form>
      <div className="chips">
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/forgot">Forgot password?</Link>
        <Link to="/admin/login">Admin</Link>
      </div>
    </Page>
  );
}
export function Cart({ drawer }) {
  const { products, cart, save, show } = useShop();
  let sum = 0;
  const content = (
    <>
      {cart.map((i, k) => {
        const p = products.find((x) => x.id === i.id),
          subtotal = (p?.sale || p?.price || 0) * i.qty;
        sum += subtotal;
        return (
          <div className="box" key={k}>
            {p && <img src={p.images[0]} width="85" alt="" />}
            <h3>
              {p?.name || "Unavailable"} {i.variant}
            </h3>
            <div className="row">
              <input
                type="number"
                className="qty"
                min="1"
                max={p?.available || 1}
                aria-label="Quantity"
                value={i.qty}
                onChange={(e) =>
                  save({
                    cart: cart.map((v, n) =>
                      n === k
                        ? {
                            ...v,
                            qty: Math.max(
                              1,
                              Math.min(p?.available || 1, +e.target.value),
                            ),
                          }
                        : v,
                    ),
                  })
                }
              />
              {money(subtotal)}
              <button
                onClick={() => save({ cart: cart.filter((v, n) => n !== k) })}
              >
                Remove
              </button>
            </div>
          </div>
        );
      })}
      {cart.length ? (
        <>
          <h3>Subtotal · {money(sum)}</h3>
          <p>Shipping and discounts are calculated at checkout.</p>
          <Link to="/checkout" className="btn">
            Checkout
          </Link>
        </>
      ) : (
        <p>Your bag is empty.</p>
      )}
      <div className="chips">
        {drawer && <Link to="/cart">View bag</Link>}
        <Link onClick={() => show("")} to="/shop">
          Continue shopping
        </Link>
      </div>
    </>
  );
  return drawer ? (
    <>
      <h2>Your bag</h2>
      {content}
    </>
  ) : (
    <Page title="Shopping bag">{content}</Page>
  );
}
function ContactFields() {
  const { user } = useShop();
  return (
    <>
      {["name", "email", "phone"].map((k) => (
        <Field
          key={k}
          name={k}
          defaultValue={user?.[k]}
          type={k === "email" ? "email" : "text"}
          label={k === "name" ? "Full name" : k}
        />
      ))}
    </>
  );
}
export function Checkout() {
  const { cart, user } = useShop(),
    [q] = useSearchParams(),
    go = useNavigate();
  const pending = localStorage.getItem("pending");
  return (
    <Page title="Delivery details">
      {pending && (
        <Link className="under" to={"/pay/" + pending}>
          Resume previous checkout
        </Link>
      )}
      <p>
        Review your total before transferring. The reservation lasts 30 minutes.
      </p>
      <Form
        title="Reserve & review total"
        save={async (b) => {
          const h = await post("/holds", {
            items: cart,
            quoteId: q.get("quote"),
            coupon: b.coupon,
            delivery: b,
          });
          localStorage.setItem("pending", h.id);
          go("/pay/" + h.id);
        }}
      >
        <ContactFields />
        <Field name="province" label="Province or territory" />
        <Field name="city" label="City" />
        <Field name="address" label="Street address" list="saved" />
        <datalist id="saved">
          {user?.addresses.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </datalist>
        <Field name="postal" label="Postal code" />
        <Field name="notes" label="Delivery instructions" optional />
        <Field name="coupon" label="Coupon" optional />
        <details>
          <summary>Gift options</summary>
          <Field name="gift" type="checkbox" label="Gift wrap" />
          <Field
            name="hide"
            type="checkbox"
            label="Hide prices from recipient"
          />
          <Field name="recipient" label="Recipient and contact" optional />
          <Field name="message" label="Gift message" optional />
          <Field name="date" label="Preferred date" type="date" optional />
        </details>
      </Form>
    </Page>
  );
}
export function Summary({ h }) {
  return (
    <div className="box">
      {h.lines.map((l) => (
        <p key={l.id}>
          {l.qty} × {l.name} {l.variant} · {money(l.price * l.qty)}
        </p>
      ))}
      <p>
        Subtotal {money(h.subtotal)} · Discount {money(h.discount)} · Delivery &
        wrapping {money(h.fee)}
      </p>
      <h3>Total {money(h.total)}</h3>
    </div>
  );
}
export function Payment() {
  const { id } = useParams();
  return (
    <Page title="Payment">
      <Remote url={"/holds/" + id}>{(h) => <Proof key={id} h={h} />}</Remote>
    </Page>
  );
}
function Proof({ h }) {
  const { demo, save, refresh } = useShop(),
    go = useNavigate();
  const [images, change] = useState([]),
    [busy, lock] = useState(false),
    [method, select] = useState(""),
    [ref, set] = useState(""),
    [terms, accept] = useState(false),
    [now, tick] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => tick(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const remaining = Math.ceil((Date.parse(h.expires) - now) / 1000),
    account = h.accounts.find((a) => a.method === method),
    correction = h.order?.status === "Payment issue";
  if (h.order && !correction)
    return (
      <Link to={"/track/" + h.order.id}>Track order AM-{h.order.number}</Link>
    );
  if (!correction && (remaining <= 0 || h.status !== "Held"))
    return (
      <>
        <p>
          Reservation expired. Already transferred? Do not pay again. Contact us
          with reference {h.id} for review.
        </p>
        <Link to="/contact">Get help</Link>
      </>
    );
  return (
    <>
      <Summary h={h} />
      <p>Checkout reference {h.id}</p>
      <h3>
        {correction
          ? "Replace payment proof"
          : Math.floor(remaining / 60) +
            ":" +
            String(remaining % 60).padStart(2, "0") +
            " remaining"}
      </h3>
      {demo && (
        <p className="box">
          Test mode. Do not transfer money or upload a real receipt.
        </p>
      )}
      <Form
        title="Confirm Order"
        disabled={
          busy ||
          !terms ||
          !account ||
          !images.length ||
          !/^[a-z0-9-]{4,80}$/i.test(ref)
        }
        save={async () => {
          const o = await post("/holds/" + h.id + "/submit", {
            reference: ref,
            method,
            terms,
            fileId: images[0].id,
          });
          localStorage.removeItem("pending");
          if (!h.quoteId && !correction) await save({ cart: [] });
          refresh();
          go("/track/" + o.id + "?submitted=1" + location.hash);
        }}
      >
        <Field
          name="method"
          label="Payment method"
          value={method}
          onChange={(e) => select(e.target.value)}
          options={[
            { label: "Select a method", value: "" },
            ...h.accounts.map((a) => a.method),
          ]}
        />
        {account && (
          <div className="box">
            <p>
              {account.title} · {account.bank} {account.number} {account.iban}
            </p>
            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(account.number)}
            >
              Copy number
            </button>
            <p>{account.instructions}</p>
          </div>
        )}
        <Field
          name="reference"
          label="Transaction ID"
          value={ref}
          onChange={(e) => set(e.target.value)}
          placeholder="4–80 letters, digits or hyphens"
        />
        <label className="inline">
          <input
            type="checkbox"
            checked={terms}
            onChange={(e) => accept(e.target.checked)}
          />
          I accept the <Link to="/terms">checkout terms</Link>
        </label>
        <h3>Upload Payment Screenshot *</h3>
        <p>
          Show the amount, date and transaction ID. Hide unrelated banking
          details. JPG or PNG only.
        </p>
        <Upload
          purpose="proof"
          holdId={h.id}
          ids={images}
          change={change}
          onBusy={lock}
        />
        {!images.length && (
          <small>
            Please upload your payment screenshot to confirm your order.
          </small>
        )}
      </Form>
      <p>
        Already paid? If upload fails, retry using this checkout or{" "}
        <Link className="under" to="/contact">
          request help
        </Link>
        . Do not transfer again.
      </p>
    </>
  );
}
export function Request() {
  const { categories, products, cfg } = useShop(),
    [q] = useSearchParams(),
    go = useNavigate(),
    [ids, set] = useState([]),
    [busy, lock] = useState(false);
  return (
    <Page title="A piece of your own">
      {cfg.pause ? (
        <p>Custom requests are paused.</p>
      ) : (
        <Form
          title="Send free request"
          disabled={busy}
          save={async (b) => {
            const c = await post("/requests", {
              ...b,
              files: ids.map((i) => i.id),
            });
            go("/request/" + c.id);
          }}
        >
          <ContactFields />
          <Field
            name="category"
            label="Category"
            options={categories.map((x) => x.name)}
          />
          <Field
            label="Related product"
            name="product"
            optional
            defaultValue={q.get("product") || ""}
            options={[
              "",
              ...products.map((p) => ({ value: p.id, label: p.name })),
            ]}
          />
          <Field
            name="description"
            label="What would you like us to make?"
            type="textarea"
          />
          <Field
            name="quantity"
            label="Quantity"
            type="number"
            min="1"
            defaultValue="1"
          />
          {[
            "Colours",
            "Materials",
            "Dimensions",
            "Budget",
            "Preferred date",
            "Instructions",
          ].map((x) => (
            <Field
              key={x}
              label={x}
              name={x}
              optional
              type={x === "Preferred date" ? "date" : "text"}
            />
          ))}
          <h3>Upload Reference Images (Optional)</h3>
          <p>
            Up to five pictures, sketches or inspirations. JPG, PNG or WebP.
          </p>
          <Upload
            purpose="reference"
            ids={ids}
            change={set}
            max={5}
            onBusy={lock}
          />
        </Form>
      )}
    </Page>
  );
}
export function Quotation() {
  const { id } = useParams(),
    { user, refresh } = useShop();
  const submit = async (b) => {
    await post("/request/" + id, b);
    refresh();
  };
  return (
    <Page title="Custom request">
      <Remote url={"/request/" + id}>
        {(q) => (
          <>
            <h3>{q.status}</h3>
            {Object.entries(q.details)
              .filter(([k, v]) => k !== "files" && v)
              .map(([k, v]) => (
                <p key={k}>
                  {k} · {String(v)}
                </p>
              ))}
            {q.details.files.map((i) => (
              <a
                key={i}
                target="_blank"
                rel="noreferrer"
                href={file(i) + "?request=" + id}
              >
                <img
                  width="140"
                  src={file(i) + "?request=" + id}
                  alt="Reference"
                />
              </a>
            ))}
            {q.quotes.map((v, i) => (
              <div className="box" key={v.id}>
                <h3>
                  {money(v.price)} · {v.status}
                </h3>
                <p>
                  {v.specs} · {v.days} days · Expires{" "}
                  {new Date(v.expires).toLocaleString()}
                </p>
                {!user?.admin &&
                  i === 0 &&
                  v.status === "Sent" &&
                  Date.parse(v.expires) > Date.now() && (
                    <Form
                      save={(b) => submit({ ...b, quoteId: v.id })}
                      title="Respond"
                    >
                      <Field
                        name="action"
                        label="Decision"
                        options={["Accepted", "Revision requested", "Declined"]}
                      />
                    </Form>
                  )}
                {v.status === "Accepted" && !user?.admin && (
                  <Link
                    className="btn"
                    to={"/checkout?quote=" + v.id + location.hash}
                  >
                    Checkout
                  </Link>
                )}
              </div>
            ))}
            {user?.admin && (
              <>
                <Form
                  save={(b) => submit({ ...b, action: "Quote" })}
                  title="Send quote"
                >
                  <Field name="specs" label="Specifications and materials" />
                  <Field
                    name="price"
                    label="Full item price excluding delivery"
                    type="number"
                  />
                  <Field name="days" label="Preparation days" type="number" />
                  <Field name="expires" label="Expiry" type="date" />
                </Form>
                <Form save={submit} title="Update">
                  <Field
                    label="Decision"
                    name="action"
                    options={["Discuss", "Decline"]}
                  />
                </Form>
              </>
            )}
            <h3>Conversation</h3>
            {q.messages.map((m) => (
              <p key={m.id}>
                {m.data.admin ? "Studio" : "Customer"} · {m.data.text}
              </p>
            ))}
            <Form
              title="Send message"
              save={async (b, f) => {
                await submit({ ...b, action: "Message" });
                f.reset();
              }}
            >
              <Field label="Message" name="text" />
            </Form>
          </>
        )}
      </Remote>
    </Page>
  );
}
export function Track() {
  const { id } = useParams(),
    { say } = useShop();
  if (!id)
    return (
      <Page title="Track order">
        <Form
          title="Email private link"
          save={async (b) => {
            await post("/recover", b);
            say("Check your email for matching orders");
          }}
        >
          <Field label="Order number without AM-" name="number" />
          <Field label="Email" name="email" type="email" />
        </Form>
      </Page>
    );
  return (
    <Page title="Order tracking">
      <Remote url={"/track/" + id}>
        {(o) => (
          <>
            <h2>AM-{o.number}</h2>
            <h3>{o.status}</h3>
            {o.status === "Payment under review" && (
              <p>
                Your order has been submitted successfully. Your payment is
                currently under review. You will receive confirmation once your
                payment has been verified.
              </p>
            )}
            <Summary h={o.hold} />
            <p>
              {o.courier} {o.tracking}
            </p>
            {o.history.map((x) => (
              <p key={x.id}>
                {new Date(x.created).toLocaleString()} · {x.data.text}
              </p>
            ))}
            {o.status === "Payment issue" &&
              (o.canCorrect ? (
                <Link to={"/pay/" + o.holdId + location.hash}>
                  Replace proof
                </Link>
              ) : (
                <Link to="/contact">Contact support about this transfer</Link>
              ))}
            <Form
              title="Request review"
              save={async (b) => {
                await post("/track/" + id, b);
                say("Request recorded");
              }}
            >
              <Field name="text" label="Cancellation, refund or issue" />
            </Form>
          </>
        )}
      </Remote>
    </Page>
  );
}
export function Account() {
  const { user: u, save, say, logout, refresh } = useShop();
  const action = async (b) => {
    await post("/profile", b);
    if (b.action !== "delete") await logout();
    else say("Deletion requested");
  };
  return (
    <Page title={"Hello, " + u.name}>
      <div className="chips">
        <Link to="/wishlist">Wishlist</Link>
        {u.admin && <Link to="/admin">Admin</Link>}
        <button onClick={logout}>Log out</button>
      </div>
      {!u.verified && (
        <button
          onClick={async () => {
            await post("/auth/resend", { email: u.email });
            say("Verification requested");
          }}
        >
          Resend verification email
        </button>
      )}
      <Remote url="/account">
        {(d) => (
          <>
            <h2>Orders</h2>
            {!d.orders.length && <p>No orders yet.</p>}
            {d.orders.map((o) => (
              <div key={o.id} className="box">
                <Link to={"/track/" + o.id}>
                  AM-{o.number} · {o.status} ↗
                </Link>
                <p>{money(o.hold.total)}</p>
                {o.payments.map((p) => (
                  <small key={p.reference}>
                    {p.method} · {p.status} · {p.reference}
                  </small>
                ))}
                {o.status === "Delivered" &&
                  o.hold.lines
                    .filter((l) => l.productId)
                    .map((l) => <Support key={l.id} product={l.productId} />)}
              </div>
            ))}
            <h2>Custom requests</h2>
            {d.requests.map((q) => (
              <p key={q.id}>
                <Link to={"/request/" + q.id}>
                  {q.details.category} · {q.status} ↗
                </Link>
              </p>
            ))}
            <h2>Notifications</h2>
            {d.updates.map((x) => (
              <p key={x.id}>{x.data.text}</p>
            ))}
          </>
        )}
      </Remote>
      <h2>Profile</h2>
      <Form
        save={async (b) => {
          await save({
            ...b,
            addresses: b.addresses.split("\n").filter(Boolean),
          });
          say("Profile updated");
          refresh();
        }}
      >
        <Field name="name" label="Name" defaultValue={u.name} />
        <Field name="phone" label="Phone" defaultValue={u.phone} />
        <Field
          name="addresses"
          label="Saved addresses, one per line"
          type="textarea"
          optional
          defaultValue={u.addresses.join("\n")}
        />
      </Form>
      <details>
        <summary>Security and account</summary>
        <Form
          save={(b) => action({ ...b, action: "password" })}
          title="Change password"
        >
          <Field name="current" label="Current password" type="password" />
          <Field
            name="password"
            type="password"
            minLength={10}
            label="New password"
          />
          {u.admin && <Field name="otp" optional label="Authenticator code" />}
        </Form>
        <button onClick={() => action({ action: "logoutAll" })}>
          Log out all devices
        </button>{" "}
        ·{" "}
        <button
          onClick={() =>
            confirm("Request account deletion?") && action({ action: "delete" })
          }
        >
          Request deletion
        </button>
      </details>
    </Page>
  );
}
export function Support({ product }) {
  const { cfg, say } = useShop(),
    [images, set] = useState([]),
    [busy, lock] = useState(false);
  const body = (
    <Form
      disabled={busy}
      title={product ? "Submit review" : "Send message"}
      save={async (b, f) => {
        await post("/feedback", {
          ...b,
          kind: product ? "Review" : "Support",
          image: images[0]?.id,
          subject: product,
        });
        f.reset();
        set([]);
        say("Submitted");
      }}
    >
      {product ? (
        <Field label="Rating" name="rating" options={[5, 4, 3, 2, 1]} />
      ) : (
        <Field label="Email" name="email" type="email" />
      )}
      <Field
        name="text"
        label={product ? "Your review" : "Message or damaged product report"}
        type="textarea"
      />
      <p>Optional photo</p>
      <Upload
        purpose={product ? "review" : "support"}
        ids={images}
        change={set}
        onBusy={lock}
      />
    </Form>
  );
  return product ? (
    body
  ) : (
    <Page title="Contact the studio">
      <p>{cfg.contact}</p>
      {cfg.whatsapp && (
        <a href={"https://wa.me/" + cfg.whatsapp.replace(/\D/g, "")}>
          WhatsApp us ↗
        </a>
      )}
      {body}
    </Page>
  );
}
