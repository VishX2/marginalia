import Image from "next/image";
import Link from "next/link";
import Meta from "./Meta";

function Heading({ children }) {
    return (
        <h2 className="flex items-center gap-3 font-display text-2xl text-violet">
        {children} <span className="h-px w-12 bg-royal" />
        </h2>
    );
    }

    function Section({ id, title, text, image, imageLeft }) {
    if (!text) return null;

    return (
        <section id={id} className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex-1">
            <Heading>{title}</Heading>
            <p className="mt-2 text-sm text-ash">{text}</p>
        </div>
        {image && (
            <Image src={image} alt="" width={600} height={400} sizes="(min-width: 640px) 9rem, 100vw"
            className={`w-full sm:w-36 ${imageLeft ? "sm:order-first" : ""}`} />
        )}
        </section>
    );
    }

export default function StoryArticle({ story }) {
    const folder = `/images/${story.slug}`;
    const [intro, ...rest] = (story.body ?? "").split(/\n\s*\n/);

    return (
        <article>
        <Link href="/stories" className="text-sm text-violet hover:underline">← Back to all stories</Link>
        <h2 className="mt-4 font-display text-5xl font-semibold">{story.title}</h2>
        <p className="mt-3 text-lg italic text-ash">{story.subtitle}</p>
        <Meta story={story} />

        <p className="mt-6 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-none first-letter:text-violet">
            {intro}
        </p>

        <div id="story" className="mt-7">
            <Heading>The miracle</Heading>
            {rest.map((paragraph, index) => (
            <p key={index} className="mt-2">{paragraph}</p>
            ))}
        </div>

        <figure className="mt-6">
            <Image src={`${folder}/scene.jpg`} alt="" width={1600} height={600} sizes="(min-width: 1024px) 32rem, 100vw" className="w-full" />
            <figcaption className="mt-2 text-center text-xs italic text-lavender">An artist’s impression</figcaption>
        </figure>

        <Section id="history" title="Historical context" text={story.history} image={`${folder}/history.jpg`} />
        <Section id="science" title="Scientific perspectives" text={story.science} image={`${folder}/science.jpg`} />
        <Section id="archaeology" title="Archaeological evidence" text={story.archaeology} image={`${folder}/archaeology.jpg`} imageLeft />
        <Section id="meaning" title="The deeper meaning" text={story.meaning} image={`${folder}/meaning.jpg`} />
        <Section title="Connections" text={story.connections} />
        <Section title="Mystery" text={story.mystery} />

        {story.quote && (
            <blockquote className="mt-10 text-center">
            <p className="font-display text-2xl italic">“{story.quote}”</p>
            <footer className="mt-2 text-sm text-lavender">{story.quote_ref}</footer>
            </blockquote>
        )}
        </article>
    );
}