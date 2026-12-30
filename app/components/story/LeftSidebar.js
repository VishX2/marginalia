import Image from "next/image";
import Link from "next/link";

const explore = [
    { title: "Science behind the stories", href: "/science", image: "night-sky" },
    { title: "About these margins", href: "/about", image: "ruins" },
    { title: "Unexplained claims", href: "/mystery", image: "universe" },
    ];

    export default function LeftSidebar({ story }) {
    const timeline = [
        ["The narrative", `The biblical account in ${story.reference}.`],
        ["Interpretations", "How readers have understood the story."],
        ["Modern research", "What historians and scientists can test."],
    ];

    return (
        <aside className="space-y-8 lg:col-start-1 lg:row-start-1">
        <div>
            <h2 className="font-display text-2xl text-violet">Explore more</h2>
            {explore.map((item) => (
            <Link key={item.href} href={item.href} className="mt-4 block hover:text-violet">
                <Image src={`/images/shared/${item.image}.jpg`} alt="" width={600} height={260} sizes="(min-width: 1024px) 25vw, 100vw" className="w-full" />
                <p className="mt-2">{item.title} →</p>
            </Link>
            ))}
        </div>

        <div className="border border-royal p-5">
            <h2 className="font-display text-2xl text-violet">A reading path</h2>
            <ol className="mt-4 list-inside list-decimal space-y-4 marker:text-violet">
            {timeline.map(([title, text]) => (
                <li key={title}>
                {title}
                <p className="text-sm text-ash">{text}</p>
                </li>
            ))}
            </ol>
        </div>
        </aside>
    );
}