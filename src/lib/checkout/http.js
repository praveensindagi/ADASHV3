import { NextResponse } from "next/server";
import { CheckoutError } from "./shared";

export const json = (body, status = 200) => NextResponse.json(body, { status });

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    throw new CheckoutError(400, "Request body must be valid JSON.", "bad-json");
  }
}

// One place that turns any failure into a safe JSON response (no stack traces or secrets leak out).
export function errorResponse(err, tag) {
  if (err instanceof CheckoutError) return json({ error: err.message, code: err.code, ...err.extra }, err.status);
  const m = err?.message || "";
  if (m === "PAYU_NOT_CONFIGURED" || m === "FIREBASE_ADMIN_NOT_CONFIGURED") {
    console.error(`[${tag}] ${m}: set the keys in the environment (see .env.example).`);
    return json({ error: "Payments are not configured on the server.", code: "not-configured" }, 500);
  }
  if (err?.statusCode === 401) {
    console.error(`[${tag}] PayU authentication failed. Check PAYU_KEY and PAYU_SALT.`);
    return json({ error: "PayU authentication failed. Check the API keys.", code: "payu-auth" }, 500);
  }
  console.error(`[${tag}]`, err?.statusCode || "", err?.error?.description || m || err);
  return json({ error: "Something went wrong. Please try again.", code: "server-error" }, 500);
}
