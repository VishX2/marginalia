import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { stories } from "../../data/stories";
import StoryHero from "../../components/story/StoryHero";


export function generateStaticParams() {
    return stories.map((story) => ({ slug: story.slug }));
}

export default function StoryPage({ params }) {
    return (
        <Suspense fallback={<main className="flex-1 p-16 text-center text-ash">Opening the story...</main>}>
        <Story params={params} />
        </Suspense>
    );
}

async function Story({ params }) {
    const { slug } = await params;
    const story = stories.find((item) => item.slug === slug);

    if (!story) notFound();

    return (
        <main className="flex-1">
            <StoryHero story={story} />
        </main>
    );
}

function Note({ title, text }) {
    if (!text) return null;

    return (
        <div className="border-t border-royal pt-4">
        <h2 className="font-display text-2xl text-violet">{title}</h2>
        <p className="mt-2 text-ash">{text}</p>
        </div>
    );
}