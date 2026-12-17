// In-memory stand-in for src/lib/finance/clientDb.js: same small API (collection/where/orderBy/limit/get/doc/add/update/set/runTransaction).
const store = new Map();                      // "collection/id" -> data
let n = 0;
export const reset = () => { store.clear(); n = 0; };
export const seed = (col, id, data) => store.set(`${col}/${id}`, { ...data });
const ts = () => Date.now();
const snap = (col, id) => { const k = `${col}/${id}`, v = store.get(k); return { id, exists: store.has(k), data: () => (v ? { ...v } : undefined) }; };
const resolve = (v) => (v && v.__sv ? ts() : v);
const clean = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, resolve(v)]));
const ref = (col, id) => ({ id, _col: col, get: async () => snap(col, id), update: async (v) => { if (!store.has(`${col}/${id}`)) throw new Error("no doc"); store.set(`${col}/${id}`, { ...store.get(`${col}/${id}`), ...clean(v) }); }, set: async (v) => { store.set(`${col}/${id}`, clean(v)); } });
const cmp = { ">=": (a, b) => a >= b, "<=": (a, b) => a <= b, "==": (a, b) => a === b, in: (a, b) => b.includes(a) };
const coll = (name, f = [], ord = null, lim = Infinity) => ({
  where: (k, o, v) => coll(name, [...f, [k, o, v]], ord, lim),
  orderBy: (k, d = "asc") => coll(name, f, [k, d], lim),
  limit: (x) => coll(name, f, ord, x),
  get: async () => {
    let rows = [...store.entries()].filter(([k]) => k.startsWith(name + "/")).map(([k, v]) => ({ id: k.slice(name.length + 1), v }));
    rows = rows.filter(({ v }) => f.every(([k, o, x]) => v[k] !== undefined && cmp[o](v[k], x)));
    if (ord) rows.sort((a, b) => (a.v[ord[0]] > b.v[ord[0]] ? 1 : -1) * (ord[1] === "desc" ? -1 : 1));
    rows = rows.slice(0, lim);
    return { size: rows.length, docs: rows.map(({ id }) => snap(name, id)) };
  },
  count: () => ({ get: async () => ({ data: () => ({ count: [...store.keys()].filter((k) => k.startsWith(name + "/")).length }) }) }),
  doc: (id) => ref(name, id || `d${String(++n).padStart(11, "0")}`),
  add: async (v) => { const id = `a${String(++n).padStart(11, "0")}`; store.set(`${name}/${id}`, clean(v)); return { id }; },
});
export const db = () => ({
  collection: (name) => coll(name),
  runTransaction: async (fn) => fn({ get: async (r) => snap(r._col, r.id), update: (r, v) => r.update(v), set: (r, v) => r.set(v) }),
});
export const FieldValue = { serverTimestamp: () => ({ __sv: true }) };
