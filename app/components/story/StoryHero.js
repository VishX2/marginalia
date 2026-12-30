import Image from "next/image";

export default function StoryHero({ story }) {
    const date = new Date(story.created_at).toLocaleDateString("en-US", {
        month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
    });

    return (
        <section className="relative flex min-h-[26rem] items-center border-b border-graphite">
        <Image src={`/images/${story.slug}/hero.jpg`} alt="" fill preload sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/60 to-transparent" />

        <div className="relative px-6 py-12 md:px-8">
            <p className="text-violet">Biblical mysteries</p>
            <h1 className="mt-3 max-w-sm font-display text-7xl font-semibold leading-none text-violet">{story.title}</h1>
            <p className="mt-5 text-xl italic">{story.subtitle}</p>
            <p className="mt-5 text-ash">{date} <span className="ml-4">2 min read</span></p>
        </div>
        </section>
    );
}