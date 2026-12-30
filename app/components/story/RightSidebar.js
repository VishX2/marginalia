import Image from "next/image";

const sections = [
    ["story", "The miracle"],
    ["history", "Historical context"],
    ["science", "Scientific perspectives"],
    ["archaeology", "Archaeological evidence"],
    ["meaning", "The deeper meaning"],
];

function Heading({ children }) {
    return <h2 className="font-display text-2xl text-violet">{children}</h2>;
    }

    export default function RightSidebar({ story }) {
    const evidence = [
        ["Documented", `${story.reference} describes the event.`, "bg-emerald-700"],
        ["Hypothesis", story.hypothesis, "bg-amber-600"],
        ["Unverified", story.unverified, "bg-violet"],
    ];

    return (
        <aside className="space-y-6 text-sm lg:col-start-3 lg:row-start-1">
        <nav>
            <Heading>In this article</Heading>
            <ol className="mt-3 list-inside list-decimal space-y-2">
            {sections.map(([id, name]) => (
                <li key={id}><a href={`#${id}`} className="hover:text-violet">{name}</a></li>
            ))}
            </ol>
        </nav>

        <div className="border-t border-graphite pt-5">
            <Image src={`/images/${story.slug}/feature.jpg`} alt="" width={800} height={800} sizes="(min-width: 1024px) 15rem, 100vw" className="w-full" />
            <h2 className="mt-4 font-display text-xl">A timeless story</h2>
            <p className="mt-2 text-ash">{story.summary}</p>
            <a href="#story" className="mt-2 inline-block text-violet">Read more →</a>
        </div>

        <div className="border-t border-graphite pt-5">
            <Heading>Evidence</Heading>
            {evidence.map(([label, text, color]) =>
            text ? (
                <div key={label} className="mt-4 flex gap-3">
                <span className={`h-4 w-4 shrink-0 rounded-full ${color}`} />
                <p>{label}<span className="block text-ash">{text}</span></p>
                </div>
            ) : null
            )}
        </div>

        {story.related_quote && (
            <blockquote className="border-t border-graphite pt-5 text-center">
            <Heading>Related quote</Heading>
            <p className="mt-3 font-display text-lg italic">“{story.related_quote}”</p>
            <footer className="mt-2 text-lavender">{story.related_ref}</footer>
            </blockquote>
        )}
        </aside>
    );
}