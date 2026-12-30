import Image from "next/image";

const sections = [
    ["story", "The story"],
    ["history", "Historical context"],
    ["science", "Scientific perspectives"],
    ["archaeology", "Archaeological evidence"],
    ["meaning", "The deeper meaning"],
];

export default function RightSidebar({ story }) {
    const evidence = [
        ["Documented", `${story.reference} describes the event.`, "bg-violet"],
        ["Hypothesis", story.hypothesis, "bg-lavender"],
        ["Unverified", story.unverified, "bg-royal"],
    ];

    return (
        <aside className="space-y-8 lg:col-start-3 lg:row-start-1">
        <nav>
            <h2 className="font-display text-2xl text-violet">In this article</h2>
            <ol className="mt-3 list-inside list-decimal space-y-2">
            {sections.map(([id, name]) => (
                <li key={id}>
                <a href={`#${id}`} className="hover:text-violet">{name}</a>
                </li>
            ))}
            </ol>
        </nav>

        <div className="border-t border-graphite pt-6">
            <Image src={`/images/${story.slug}/feature.jpg`} alt="" width={800} height={800} sizes="(min-width: 1024px) 25vw, 100vw" className="w-full" />
            <h2 className="mt-4 font-display text-2xl">A timeless story</h2>
            <p className="mt-2 text-ash">{story.summary}</p>
        </div>

        <div className="border-t border-graphite pt-6">
            <h2 className="font-display text-2xl">Evidence and interpretation</h2>
            {evidence.map(([label, text, color]) =>
            text ? (
                <div key={label} className="mt-4 flex gap-3">
                <span className={`mt-1 h-4 w-4 shrink-0 rounded-full ${color}`} />
                <p>
                    {label}
                    <span className="block text-sm text-ash">{text}</span>
                </p>
                </div>
            ) : null
            )}
        </div>

        {story.related_quote && (
            <blockquote className="border-t border-graphite pt-6 text-center">
            <p className="font-display text-xl italic">“{story.related_quote}”</p>
            <footer className="mt-2 text-lavender">{story.related_ref}</footer>
            </blockquote>
        )}
        </aside>
    );
}