import Link from "next/link";
import { getStories } from "../lib/stories"
import Image from "next/image";

export default async function StoryList() {
    const stories = await getStories();
    return (
        <section className="px-6 py-16 md:px-12">
        <h2 className="font-display text-4xl font-semibold">Latest stories</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
            {stories.map((story) => (
            <Link
                key={story.slug}
                href={`/stories/${story.slug}`}
                className="border border-graphite bg-obsidian transition-colors hover:border-violet"
                >
                <div className="relative aspect-video">
                    <Image
                    src={`/images/${story.slug}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                    />
                </div>
                <div className="p-6">
                    <p className="text-lavender">{story.reference}</p>
                    <h3 className="mt-3 font-display text-3xl">{story.title}</h3>
                    <p className="mt-3 text-ash">{story.summary}</p>
                </div>
            </Link>
            ))}
        </div>
        </section>
    );
}