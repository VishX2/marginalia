import Link from "next/link";
import { cacheLife } from "next/cache";

const links = ["Stories", "Science", "Mystery", "About", "Contact"];

async function getCurrentYear() {
    "use cache";
    cacheLife("max");
    return new Date().getFullYear();
}

export default async function Footer() {
    const year = await getCurrentYear();

    return (
        <footer className="border-t border-royal px-6 py-8 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/" className="font-display text-2xl">Marginalia</Link>
            <nav className="flex flex-wrap gap-6 text-lavender">
            {links.map((name) => (
                <Link key={name} href={`/${name.toLowerCase()}`} className="hover:text-violet">
                {name}
                </Link>
            ))}
            </nav>
        </div>
        <p className="mt-4 text-sm text-lavender">© {year} Marginalia</p>
        </footer>
    );
}