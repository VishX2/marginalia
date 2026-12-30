import { Suspense } from "react";
import { notFound } from "next/navigation";
import StoryHero from "../../components/story/StoryHero";
import StoryArticle from "../../components/story/StoryArticle";
import LeftSidebar from "../../components/story/LeftSidebar";
import RightSidebar from "../../components/story/RightSidebar";
import RelatedStories from "../../components/story/RelatedStories";
import { getStories } from "../../lib/stories";

export async function generateStaticParams() {
    const stories = await getStories();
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
    const stories = await getStories();
    const story = stories.find((item) => item.slug === slug);

    if (!story) notFound();

    return (
        <main className="flex-1">
        <StoryHero story={story} />

        <div className="mx-auto grid w-full max-w-7xl items-start gap-8 px-8 py-8 lg:grid-cols-[11rem_minmax(0,1fr)_12rem]">
            <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <StoryArticle story={story} />
            </div>
            <LeftSidebar story={story} />
            <RightSidebar story={story} />
        </div>

        <RelatedStories stories={stories} currentSlug={slug} />
        </main>
    );
}