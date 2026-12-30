import Image from "next/image";
import Meta from "./Meta";

export default function StoryHero({ story }) {
    return (
        <section className="relative border-b border-graphite overflow-hidden">
            <div aria-hidden="true" className="flare" />
        <Image src={`/images/${story.slug}/hero.jpg`} alt="" fill preload sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/50 to-transparent" />

        <div className="relative mx-auto flex min-h-[22rem] w-full max-w-7xl flex-col justify-center px-8 py-10">
            <p className="flex items-center gap-3 text-sm uppercase text-violet">
            Biblical mysteries <span className="h-px w-24 bg-royal" />
            </p>
            <h1 className="mt-3 max-w-xs font-display text-7xl font-semibold leading-none text-violet">{story.title}</h1>
            <p className="mt-5 text-xl italic">{story.subtitle}</p>
            <Meta story={story} />
        </div>
        </section>
    );
}