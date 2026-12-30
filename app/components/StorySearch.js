"use client";

import { useState } from "react";
import Link from "next/link";
import { stories } from "../data/stories";

export default function StorySearch() {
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
                className="group block border-b border-graphite py-8"
            >
                <p className="text-lavender">{story.reference}</p>
                <h2 className="font-display text-4xl group-hover:text-violet">{story.title}</h2>
                <p className="mt-2 text-ash">{story.summary}</p>
            </Link>
            ))}
        </div>

        {results.length === 0 && (
            <p className="mt-6 text-ash">No stories match. Try a different word.</p>
        )}
        </>
    );
}