import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { stories } from "../../data/stories";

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
        <main className="flex-1 grid content-start gap-10 px-6 py-16 md:px-12 lg:grid-cols-[1fr_2fr_1fr]">
            <article className="lg:col-start-2 lg:row-start-1">
                <Link href="/stories" className="text-violet hover:underline">
                Back to all stories
                </Link>
                <p className="mt-8 text-lavender">{story.reference}</p>
                <h1 className="mt-2 font-display text-5xl font-semibold">{story.title}</h1>
                <p className="mt-8 text-xl leading-relaxed">{story.text}</p>
            </article>

            <aside className="space-y-8 lg:col-start-1 lg:row-start-1">
                <Note title="Science" text={story.science} />
                <Note title="Mystery" text={story.mystery} />
            </aside>

            <aside className="space-y-8 lg:col-start-3 lg:row-start-1">
                <Note title="Meaning" text={story.meaning} />
                <Note title="Connections" text={story.connections} />
            </aside>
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