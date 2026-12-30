import { Suspense } from "react";
import { notFound } from "next/navigation";
import StoryHero from "../../components/story/StoryHero";
import StoryArticle from "../../components/story/StoryArticle";
import { getStories } from "../../lib/stories";
import LeftSidebar from "../../components/story/LeftSidebar";
import RightSidebar from "../../components/story/RightSidebar";
import RelatedStories from "../../components/story/RelatedStories";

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

        <div className="grid gap-10 px-6 py-8 md:px-8 lg:grid-cols-[1fr_2fr_1fr]">
            <div className="lg:col-start-2">
                <StoryArticle story={story} />
                <LeftSidebar story={story} />
                <RightSidebar story={story} />
                
            </div>
            <RelatedStories stories={stories} currentSlug={slug} />
        </div>
        </main>
    );
}