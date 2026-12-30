import Link from "next/link";
import { stories } from "../data/stories";
import StorySearch from "../components/StorySearch";

export const metadata = {
    title: "Stories | Marginalia",
};

export default function StoriesPage() {
    return (
        <main className="flex-1 mx-auto w-full max-w-4xl px-6 py-16">
            <h1 className="font-display text-6xl font-semibold">Stories</h1>
            <p className="mt-4 text-xl text-ash">Read the story, then explore its margins.</p>

            <StorySearch />
        </main>
    );
}