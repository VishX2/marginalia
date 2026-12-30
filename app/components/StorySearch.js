"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function StorySearch({ stories }) {
    const [query, setQuery] = useState("");
    const words = query.trim().toLowerCase();

    const results = stories.filter((story) =>
        `${story.title} ${story.reference} ${story.summary}`.toLowerCase().includes(words)
    );

    return (
        <>
        <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search stories, for example: star or Daniel"
            aria-label="Search stories"
            className="mt-8 w-full border border-graphite bg-obsidian p-3 focus:border-violet focus:outline-none"
        />

        <div className="mt-8 border-t border-graphite">
            {results.map((story) => (
            <Link
                key={story.slug}
                href={`/stories/${story.slug}`}
                className="group flex flex-col gap-5 border-b border-graphite py-8 sm:flex-row sm:items-center"
            >
                <div className="relative aspect-video w-full shrink-0 overflow-hidden border border-graphite group-hover:border-violet sm:w-56">
                <Image
                    src={`/images/${story.slug}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 14rem, 100vw"
                    className="object-cover"
                />
                </div>

                <div>
                <p className="text-lavender">{story.reference}</p>
                <h2 className="font-display text-4xl group-hover:text-violet">{story.title}</h2>
                <p className="mt-2 text-ash">{story.summary}</p>
                </div>
            </Link>
            ))}
        </div>

        {results.length === 0 && <p className="mt-6 text-ash">No stories match. Try a different word.</p>}
        </>
    );
}