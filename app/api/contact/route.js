export async function POST(request) {
    const { name, message } = await request.json();

    if (!name?.trim() || !message?.trim()) {
        return Response.json({ error: "Please fill in both fields." }, { status: 400 });
    }

    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        },
        body: JSON.stringify({
        from: "Marginalia <onboarding@resend.dev>",
        to: process.env.CONTACT_EMAIL,
        subject: "New message from Marginalia",
        text: `From: ${name}\n\n${message}`,
        }),
    });

    if (!response.ok) {
        console.error(await response.text());
        return Response.json({ error: "Email failed." }, { status: 502 });
    }

    return Response.json({ ok: true });
}