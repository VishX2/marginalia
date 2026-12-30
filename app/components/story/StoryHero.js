import Image from "next/image";
import { details } from "../../data/details";

export default function StoryHero({ story }) {
    return (
        <section className="relative flex min-h-80 items-center border-b border-graphite">
        <Image src={`/images/${story.slug}/hero.jpg`} alt="" fill preload sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/60 to-transparent" />

        <div className="relative px-6 py-12 md:px-8">
            <p className="text-violet">Biblical mysteries</p>
            <h1 className="mt-3 max-w-sm font-display text-6xl font-semibold text-violet">{story.title}</h1>
            <p className="mt-4 text-xl italic">{details[story.slug].subtitle}</p>
            <p className="mt-4 text-ash">2 min read</p>
        </div>
        </section>
    );
}