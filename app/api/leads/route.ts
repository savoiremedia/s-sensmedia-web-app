export async function POST(req: Request) {
  try {
    const body = await req.json();
    // TODO: append `body` to Google Sheet here
    // Fields: source, name, email, phone, subject, message, services, page, createdAt
    return Response.json({ ok: true, received: body });
  } catch {
    return new Response("Bad request", { status: 400 });
  }
}
