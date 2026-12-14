import { addSubscriber, consumeRateLimit } from "@/lib/db";
import {
  apiError,
  getClientFingerprint,
  isSameOriginRequest,
  jsonNoStore,
  readJsonBody,
} from "@/lib/security";
import { subscribeSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return apiError(403, "forbidden_origin", "This request must come from theBrandOS.tech.");
  }

  try {
    const fingerprint = getClientFingerprint(request);
    const limit = await consumeRateLimit(
      `subscribe:${fingerprint}`,
      RATE_LIMIT,
      RATE_WINDOW_MS,
    );
    if (!limit.allowed) {
      return apiError(
        429,
        "rate_limited",
        "Too many sign-up attempts. Try again later.",
        { "Retry-After": String(limit.retryAfterSeconds) },
      );
    }
  } catch {
    return apiError(503, "temporarily_unavailable", "Sign-ups are temporarily unavailable.");
  }

  const body = await readJsonBody(request, 4096);
  if (!body.ok) return body.response;

  const parsed = subscribeSchema.safeParse(body.value);
  if (!parsed.success) {
    return apiError(
      400,
      "invalid_input",
      "Check the email address and try again.",
    );
  }

  // Honeypot: bots that fill the hidden field get a normal-looking response
  // without writing anything to the database.
  if (parsed.data.companyWebsite) {
    return jsonNoStore({ ok: true, message: "You're on the list." });
  }

  try {
    await addSubscriber(parsed.data.email, parsed.data.role);
  } catch {
    return apiError(
      503,
      "storage_unavailable",
      "We couldn't save that just now. Please try again shortly.",
    );
  }

  return jsonNoStore(
    { ok: true, message: "You're on the list." },
    { status: 201 },
  );
}
