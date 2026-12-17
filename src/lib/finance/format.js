// Client-safe formatting (no server imports). Amounts arrive as integer paise.
export const inr = (p, { sign = false } = {}) => {
  const n = Math.round((Number(p) || 0) / 100), a = Math.abs(n);
  const s = a.toLocaleString("en-IN");
  return (n < 0 ? "-" : sign && n > 0 ? "+" : "") + "₹" + s;
};
export const lakh = (p) => { const n = (Number(p) || 0) / 100; return Math.abs(n) >= 1e5 ? `₹${(n / 1e5).toFixed(2)}L` : inr(p); };
export const pct = (x, d = 0) => (x === null || x === undefined ? "–" : `${(x * 100).toFixed(d)}%`);
export const dmy = (k) => { if (!k) return ""; const [y, m, d] = k.split("-"); return `${+d} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m - 1]} ${y.slice(2) === String(new Date().getFullYear()).slice(2) ? "" : y}`.trim(); };
export const monthLabel = (ym) => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+ym.slice(5, 7) - 1];
