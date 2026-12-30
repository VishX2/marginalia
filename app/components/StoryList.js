import Link from "next/link";
import { stories } from "../data/stories";

export default function StoryList() {
    return (
        <section className="px-6 py-16 md:px-12">
        <h2 className="font-display text-4xl font-semibold">Latest stories</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
            {stories.map((story) => (
            <Link
                key={story.slug}
                href={`/stories/${story.slug}`}
                className="border border-graphite bg-obsidian p-6 transition-colors hover:border-violet"
            >
                <p className="text-lavender">{story.reference}</p>
                <h3 className="mt-3 font-display text-3xl">{story.title}</h3>
                <p className="mt-3 text-ash">{story.summary}</p>
            </Link>
            ))}
        </div>
        </section>
    );
}