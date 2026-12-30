import prisma from "../../../lib/prisma";

function invalid(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (!contentType.includes("application/json")) return invalid("Expected a JSON request.", 415);
  if (contentLength > 12_000) return invalid("Message is too large.", 413);

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) return invalid("Request origin is not allowed.", 403);
    } catch {
      return invalid("Request origin is not allowed.", 403);
    }
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return invalid("Request body is not valid JSON.");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return invalid("Please check the form fields.");

  const payload = body as Record<string, unknown>;
  if (typeof payload.website === "string" && payload.website.trim()) return Response.json({ ok: true }, { status: 201 });

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const subject = typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  if (name.length < 1 || name.length > 100) return invalid("Name must be between 1 and 100 characters.");
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return invalid("Enter a valid email address.");
  if (subject.length > 160) return invalid("Topic must be 160 characters or fewer.");
  if (message.length < 10 || message.length > 5000) return invalid("Message must be between 10 and 5,000 characters.");

  try {
    await prisma.contactMessage.create({
      data: { name, email, subject: subject || null, message },
    });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Contact message could not be stored.", error);
    return invalid("Message storage is temporarily unavailable.", 503);
  }
}