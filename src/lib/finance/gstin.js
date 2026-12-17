// GSTIN: 15 characters. 2-digit state code, 10-character PAN, entity number, "Z", and a check character.
// The check character is a base-36 weighted checksum, so a mistyped GSTIN is caught before it is saved.
const CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
export function gstinValid(v) {
  const g = String(v || "").trim().toUpperCase();
  if (!/^[0-3][0-9][A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(g)) return false;
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const p = CHARS.indexOf(g[i]) * (i % 2 === 0 ? 1 : 2);
    sum += Math.floor(p / 36) + (p % 36);
  }
  return CHARS[(36 - (sum % 36)) % 36] === g[14];
}
/** 27AAACM1234B1Z1 -> 27AAAC•••••••Z1. Shown in lists; the full number stays in the record and the export. */
export const maskGstin = (g) => (g && g.length === 15 ? `${g.slice(0, 6)}•••••••${g.slice(13)}` : "");
