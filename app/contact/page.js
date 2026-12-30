"use client";

import { useState } from "react";

export default function ContactPage() {
    const [status, setStatus] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        const form = event.target;
        setStatus("Sending...");

        try {
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });
        if (!response.ok) throw new Error();
        form.reset();
        setStatus("Thank you. Your message was received.");
        } catch {
        setStatus("Your message was not sent. Please try again.");
        }
    }

    const field = "w-full border border-graphite bg-obsidian p-3 focus:border-violet focus:outline-none";

    return (
        <main className="flex-1 mx-auto w-full max-w-xl px-6 py-16">
        <h1 className="font-display text-6xl font-semibold">Contact</h1>

        <form onSubmit={handleSubmit} className="mt-10 space-y-4">
            <input name="name" placeholder="Your name" aria-label="Your name" required className={field} />
            <textarea name="message" placeholder="Your message" aria-label="Your message" rows={5} required className={field} />
            <button type="submit" className="bg-violet px-6 py-3 text-void">Send message</button>
        </form>

        <p role="status" className="mt-4 text-ash">{status}</p>
        </main>
    );
}