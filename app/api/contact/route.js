export async function POST(request) {
    const { name, message } = await request.json();

    if (!name?.trim() || !message?.trim()) {
        return Response.json({ error: "Please fill in both fields." }, { status: 400 });
    }

    console.log("New message:", { name, message });
    return Response.json({ ok: true });
}