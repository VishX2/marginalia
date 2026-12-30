import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex-1 px-6 py-24 text-center">
        <h1 className="font-display text-6xl">This page is not in the book</h1>
        <Link href="/stories" className="mt-6 inline-block text-violet hover:underline">
            Browse the stories
        </Link>
        </main>
    );
}