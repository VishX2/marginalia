import Image from "next/image";
import Link from "next/link";

export default function RelatedStories({ stories, currentSlug }) {
    const related = stories.filter((story) => story.slug !== currentSlug).slice(0, 3);

    return (
        <section className="mx-auto w-full max-w-7xl border-t border-graphite px-8 py-8">
        <h2 className="font-display text-2xl text-violet">Related stories</h2>

        <div className="mt-4 grid gap-5 md:grid-cols-3">
            {related.map((story) => (
            <Link key={story.slug} href={`/stories/${story.slug}`} className="hover:text-violet">
                <div className="relative aspect-[10/3]">
                <Image
                    src={`/images/${story.slug}/hero.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover object-right"
                />
                </div>
                <p className="mt-2">{story.title} →</p>
            </Link>
            ))}
        </div>
        </section>
  );
}