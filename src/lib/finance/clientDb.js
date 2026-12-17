import {
  collection, doc, getDoc, getDocs, addDoc, updateDoc, setDoc, query, where, orderBy, limit as qLimit,
  runTransaction as fsTransaction, serverTimestamp, getCountFromServer,
} from "firebase/firestore";
import { db as firestore } from "../../firebase/config";

// Finance reads and writes Firestore straight from the browser, like every other dashboard page. This is a small adapter
// so the finance code (store.js, income.js, service.js) keeps one simple style: db().collection(x).where().get() and so on.
// WHO may do this is decided by firestore.rules (the "owners" list), never by this file.
const fs = () => {
  if (!firestore) throw Object.assign(new Error("Firebase is not set up for this dashboard."), { status: 503 });
  return firestore;
};
const snap = (s) => ({ id: s.id, exists: s.exists(), data: () => s.data() });
const docRef = (ref) => ({ id: ref.id, _ref: ref, get: async () => snap(await getDoc(ref)), update: (v) => updateDoc(ref, v), set: (v) => setDoc(ref, v) });
const coll = (name, parts = []) => ({
  where: (f, o, v) => coll(name, [...parts, where(f, o, v)]),
  orderBy: (f, d) => coll(name, [...parts, orderBy(f, d)]),
  limit: (n) => coll(name, [...parts, qLimit(n)]),
  get: async () => { const s = await getDocs(query(collection(fs(), name), ...parts)); return { docs: s.docs.map(snap), size: s.size }; },
  count: () => ({ get: async () => { const c = await getCountFromServer(query(collection(fs(), name), ...parts)); return { data: () => ({ count: c.data().count }) }; } }),
  doc: (id) => docRef(id ? doc(fs(), name, id) : doc(collection(fs(), name))),
  add: async (v) => { const r = await addDoc(collection(fs(), name), v); return { id: r.id }; },
});

export const db = () => ({
  collection: (name) => coll(name),
  runTransaction: (fn) => fsTransaction(fs(), (t) => fn({
    get: async (r) => snap(await t.get(r._ref)),
    update: (r, v) => t.update(r._ref, v),
    set: (r, v) => t.set(r._ref, v),
  })),
});
export const FieldValue = { serverTimestamp };
