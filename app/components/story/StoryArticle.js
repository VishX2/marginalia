import Image from "next/image";
import Link from "next/link";

function Section({ id, title, text, image, imageLeft }) {
    if (!text) return null;

    return (
        <section id={id} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex-1">
            <h2 className="font-display text-2xl text-violet">{title}</h2>
            <p className="mt-2 text-ash">{text}</p>
        </div>
        <Image
            src={image}
            alt=""
            width={600}
            height={400}
            sizes="(min-width: 640px) 12rem, 100vw"
            className={`w-full sm:w-48 ${imageLeft ? "sm:order-first" : ""}`}
        />
        </section>
    );
    }

export default function StoryArticle({ story }) {
    const folder = `/images/${story.slug}`;

    return (
        <article className="min-w-0">
        <Link href="/stories" className="text-violet hover:underline">
            ← Back to all stories
        </Link>

        <h2 className="mt-4 font-display text-5xl font-semibold">{story.title}</h2>
        <p className="mt-3 text-xl italic text-ash">{story.subtitle}</p>
        <p className="mt-3 text-lavender">{story.reference}</p>

        <section id="story">
            {(story.body ?? "").split(/\n\s*\n/).map((paragraph, index) => (
                <p
                    key={index}
                    className={`mt-5 text-lg leading-relaxed ${index === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-none first-letter:text-violet" : ""}`}
                >
                    {paragraph}
                </p>
            ))}

            <figure className="mt-8">
            <Image
                src={`${folder}/scene.jpg`}
                alt=""
                width={1600}
                height={600}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="w-full"
            />
            <figcaption className="mt-2 text-center text-sm italic text-lavender">
                An artist’s impression
            </figcaption>
            </figure>
        </section>

        <Section id="history" title="Historical context" text={story.history} image={`${folder}/history.jpg`} />
        <Section id="science" title="Scientific perspectives" text={story.science} image={`${folder}/science.jpg`} />
        <Section id="archaeology" title="Archaeological evidence" text={story.archaeology} image={`${folder}/archaeology.jpg`} imageLeft />
        <Section id="meaning" title="The deeper meaning" text={story.meaning} image={`${folder}/meaning.jpg`} />

        {[["Connections", story.connections], ["Mystery", story.mystery]].map(([title, text]) =>
            text ? (
                <section key={title} className="mt-8">
                <h2 className="font-display text-2xl text-violet">{title}</h2>
                <p className="mt-2 text-ash">{text}</p>
                </section>
            ) : null
        )} 
        </article>
    );
}