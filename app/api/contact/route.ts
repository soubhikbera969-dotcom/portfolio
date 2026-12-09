type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as ContactPayload | null;

  if (!body?.name || !body?.email || !body?.message) {
    return Response.json({ ok: false, error: "Missing fields" }, { status: 400 });
  }

  console.log("[contact] new message", {
    name: body.name,
    email: body.email,
    message: body.message,
  });

  return Response.json({ ok: true });
}
