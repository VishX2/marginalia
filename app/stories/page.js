import Link from "next/link";
import { stories } from "../data/stories";

export const metadata = {
    title: "Stories | Marginalia",
};

export default function StoriesPage() {
    return (
        <main className="flex-1 mx-auto w-full max-w-4xl px-6 py-16">
            <h1 className="font-display text-6xl font-semibold">Stories</h1>
            <p className="mt-4 text-xl text-ash">Read the story, then explore its margins.</p>

            <div className="mt-12 border-t border-graphite">
                {stories.map((story) => (
                <Link
                    key={story.slug}
                    href={`/stories/${story.slug}`}
                    className="group block border-b border-graphite py-8"
                >
                    <p className="text-lavender">{story.reference}</p>
                    <h2 className="font-display text-4xl group-hover:text-violet">{story.title}</h2>
                    <p className="mt-2 text-ash">{story.summary}</p>
                </Link>
                ))}
            </div>
        </main>
    );
}