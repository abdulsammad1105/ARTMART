import { createContext, useContext, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { X, UploadCloud } from "lucide-react";
export const Context = createContext(null),
  useShop = () => useContext(Context);
export const money = (x) => "Rs. " + Number(x).toLocaleString("en-PK");
export const http = axios.create({
  baseURL: "/api",
  headers: { "X-Artmart": "1" },
});
http.interceptors.request.use((c) => {
  if (location.hash.length === 65)
    c.headers["X-Access"] = location.hash.slice(1);
  return c;
});
export const get = async (url) => (await http.get(url)).data,
  post = async (url, data = {}) => (await http.post(url, data)).data;
export const error = (e) =>
  e.response?.data?.error || e.message || "Please try again";
export const file = (id) => "/api/files/" + id;
export const fields = (form) => Object.fromEntries(new FormData(form));
export function Field({
  label,
  name,
  options,
  optional = false,
  type = "text",
  ...props
}) {
  const common = { name, required: !optional && type !== "checkbox", ...props };
  return (
    <label className={type === "checkbox" ? "inline" : ""}>
      {label}
      {optional && type !== "checkbox" ? " (optional)" : ""}
      {options ? (
        <select {...common}>
          {options.map((x) => (
            <option key={x.value ?? x} value={x.value ?? x}>
              {x.label ?? x}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea rows="4" {...common} />
      ) : (
        <input type={type} {...common} />
      )}
    </label>
  );
}
export function Form({
  save,
  children,
  title = "Save",
  disabled = false,
  className = "",
  ...rest
}) {
  const [busy, set] = useState(false),
    [err, bad] = useState("");
  return (
    <form
      className={className}
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy || disabled) return;
        set(true);
        bad("");
        try {
          await save(fields(e.currentTarget), e.currentTarget);
        } catch (ex) {
          bad(error(ex));
        } finally {
          set(false);
        }
      }}
      {...rest}
    >
      {children}
      {err && <p role="alert">{err}</p>}
      <button disabled={busy || disabled} className="btn">
        {busy ? "Please wait…" : title}
      </button>
    </form>
  );
}
export function Dialog({ children, close, side = false }) {
  const ref = useRef();
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={side ? "side" : ""}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dialog">
        <button className="x" aria-label="Close" onClick={close}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
export function Upload({
  purpose,
  holdId,
  ids,
  change,
  max = 1,
  onBusy = () => {},
}) {
  const [state, set] = useState(""),
    [busy, lock] = useState(false);
  async function upload(files) {
    if (busy) return;
    if (files.length + ids.length > max)
      return set("Maximum " + max + " image(s). Remove an image first.");
    lock(true);
    onBusy(true);
    let next = [...ids];
    try {
      for (const f of files) {
        if (f.size > 5242880) throw Error("Maximum 5 MB per image");
        const fd = new FormData();
        if (holdId) fd.append("holdId", holdId);
        fd.append("image", f);
        const { data } = await http.post("/upload/" + purpose, fd, {
          onUploadProgress: (e) =>
            set("Uploading " + Math.floor(e.progress * 100) + "%"),
        });
        next = [...next, { id: data.id, src: URL.createObjectURL(f) }];
        change(next);
      }
      set("Upload complete");
    } catch (e) {
      set(error(e));
    } finally {
      lock(false);
      onBusy(false);
    }
  }
  return (
    <section>
      <div
        className="drop"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          upload([...e.dataTransfer.files]);
        }}
      >
        <UploadCloud />
        Drop here or choose an image · 5 MB each
        <input
          aria-label="Choose image"
          type="file"
          accept={
            purpose === "proof"
              ? "image/png,image/jpeg"
              : "image/png,image/jpeg,image/webp"
          }
          multiple={max > 1}
          disabled={busy || ids.length >= max}
          onChange={(e) => {
            upload([...e.target.files]);
            e.target.value = "";
          }}
        />
        <small aria-live="polite">{state}</small>
      </div>
      <div className="flex flex-wrap gap-3">
        {ids.map((i) => (
          <div key={i.id}>
            <img width="100" src={i.src || file(i.id)} alt="Upload preview" />
            <button
              type="button"
              disabled={busy}
              onClick={async () => {
                change(ids.filter((x) => x !== i));
                set("");
                if (purpose === "proof")
                  try {
                    await http.delete("/upload/" + i.id);
                  } catch {
                    set("Removal failed. Replace before submitting.");
                  }
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Page({ title, children, wide = false }) {
  useEffect(() => {
    document.title = title + " · ARTMART";
  }, [title]);
  return (
    <main className={wide ? "page" : "page narrow"}>
      <small>
        <Link to="/">Home</Link> / {title}
      </small>
      <h1>{title}</h1>
      {children}
    </main>
  );
}
