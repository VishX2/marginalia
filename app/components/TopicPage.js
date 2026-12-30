import Link from "next/link";
import { stories } from "../data/stories";

export default function TopicPage({ title, intro, field }) {
    return (
        <main className="flex-1 mx-auto w-full max-w-4xl px-6 py-16">
        <h1 className="font-display text-6xl font-semibold">{title}</h1>
        <p className="mt-4 text-xl text-ash">{intro}</p>

        <div className="mt-12">
            {stories.map((story) => (
            <section key={story.slug} className="border-t border-graphite py-8">
                <h2 className="font-display text-3xl">{story.title}</h2>
                <p className="mt-3 text-ash">{story[field]}</p>
                <Link
                href={`/stories/${story.slug}`}
                className="mt-3 inline-block text-violet hover:underline"
                >
                Read the story
                </Link>
            </section>
            ))}
        </div>
        </main>
    );
}