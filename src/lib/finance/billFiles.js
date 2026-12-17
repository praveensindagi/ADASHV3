import { getBlob, ref, uploadBytes } from "firebase/storage";
import { auth, storage } from "../../firebase/config";
import { ATTACH_EXT, MAX_RAW_BYTES, ATTACH_PATH_RE } from "./billReader";
import { istKey } from "./metrics";

// Bill files live in Firebase Storage under finance/bills/, readable and writable only by owners (storage.rules).
// They never get a public link: the dashboard downloads the bytes while signed in and shows them from memory.

/** The real type of a file from its first bytes (a browser version of sniffType). */
export function sniffBytes(b) {
  if (!b || b.length < 12) return "";
  const text = (from, to) => String.fromCharCode(...b.slice(from, to));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") return "image/webp";
  if (text(0, 5) === "%PDF-") return "application/pdf";
  return "";
}
const hex = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (x) => x.toString(16).padStart(2, "0")).join("");
const b64 = (bytes) => { let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(s); };

/** Stores the bill, then asks the server (only if it has an Anthropic key) to read it. Returns the attachment and any fields it read. */
export async function storeAndRead(blob, name) {
  if (!storage || !auth?.currentUser) throw new Error("Bill storage is not set up (NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET).");
  if (blob.size > MAX_RAW_BYTES) throw new Error("The file is too large. Use a file under 3 MB, or a photo.");
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const mime = sniffBytes(bytes);
  if (!mime || !ATTACH_EXT[mime]) throw new Error("Use a photo (JPG, PNG, WebP) or a PDF.");
  const today = istKey(Date.now());
  const path = `finance/bills/${today.slice(0, 4)}${today.slice(5, 7)}/${hex(12)}.${ATTACH_EXT[mime]}`;
  try { await uploadBytes(ref(storage, path), bytes, { contentType: mime, cacheControl: "private, no-store" }); }
  catch { throw new Error("The file could not be stored. Is your account on the owners list, and are the storage rules published?"); }
  const attachment = { path, name: String(name || "bill").replace(/[^\w.\- ]/g, "").slice(0, 100) || "bill", type: mime, size: bytes.length };
  let out = { reader: "not_configured", fields: {}, warnings: ["Automatic reading is not set up (needs ANTHROPIC_API_KEY on the dashboard server). The bill is attached; fill in the details by hand."], documentType: "" };
  try {
    const idToken = await auth.currentUser.getIdToken();
    const res = await fetch("/api/finance/bills/read", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` }, body: JSON.stringify({ mime, data: b64(bytes) }) });
    if (res.ok) out = await res.json();
  } catch { /* reading is optional; the attachment is already saved */ }
  return { attachment, ...out };
}

export async function openBill(path) {
  if (!storage || !ATTACH_PATH_RE.test(String(path || ""))) throw new Error("This bill could not be opened.");
  try { return await getBlob(ref(storage, path)); } catch { throw new Error("This bill could not be opened."); }
}
