// Lets plain Node run our server modules: resolves "@/" to src/, stubs "server-only",
// swaps the real Firebase Admin and Razorpay clients for in-memory fakes, and adds ".js" where omitted.
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mocks = {
  "@/lib/firebaseAdmin": "tests/mocks/firebaseAdmin.js",
  "@/lib/finance/clientDb": "tests/mocks/clientDb.js",
  "@/lib/razorpay": "tests/mocks/razorpay.js",
  "next/headers": "tests/mocks/next.js",
  "next/navigation": "tests/mocks/next.js",
};

export async function resolve(specifier, context, next) {
  if (specifier === "server-only") return { url: "data:text/javascript,", shortCircuit: true };
  if (mocks[specifier]) return { url: pathToFileURL(path.join(root, mocks[specifier])).href, shortCircuit: true };
  let target = null;
  if (specifier.startsWith("@/")) target = path.join(root, "src", specifier.slice(2));
  else if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith("file:")) {
    target = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier);
  }
  if (target) {
    for (const cand of [target, target + ".js", target + ".mjs", path.join(target, "index.js")]) {
      if (existsSync(cand) && !/\/$/.test(cand) && path.extname(cand)) return { url: pathToFileURL(cand).href, shortCircuit: true };
    }
  }
  return next(specifier, context);
}
