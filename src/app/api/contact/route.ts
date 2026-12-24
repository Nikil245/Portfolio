import { profile } from "@/data/portfolio";
import { validMessage, body } from "@/lib/contact";

export async function POST(request: Request) {
  const { RESEND_API_KEY: key, CONTACT_FROM: from } = process.env;
  if (!key || !from || !profile.email) return new Response(null, { status: 503 });
  if (
    !request.headers.get("content-type")?.startsWith("application/json") ||
    Number(request.headers.get("content-length")) > 24000
  )
    return new Response(null, { status: 400 });
  const data = await request.json().catch(() => null);
  if (!validMessage(data)) return new Response(null, { status: 422 });
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [profile.email],
        reply_to: data.email,
        subject: "Portfolio — " + data.subject,
        text: body(data),
      }),
    });
    if (response.ok && (await response.json()).id) return Response.json({ accepted: true });
  } catch {
    /* Keep service details private. */
  }
  return new Response(null, { status: 502 });
}
