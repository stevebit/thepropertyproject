function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  if (!isRecord(body)) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const email = body.email;
  const mobile = body.mobile;
  if (typeof email !== "string" || !email.includes("@")) {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (typeof mobile !== "string" || mobile.replace(/\D/g, "").length < 8) {
    return Response.json({ ok: false }, { status: 400 });
  }

  return Response.json({ ok: true });
}
