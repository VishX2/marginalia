import { cacheLife } from "next/cache";

async function getCurrentYear() {
    "use cache";
    cacheLife("max");
    return new Date().getFullYear();
}

export default async function Footer() {
    const year = await getCurrentYear();

    return (
        <footer className="border-t border-graphite px-6 py-10 text-center md:px-12">
        <p className="font-display text-2xl">Marginalia</p>
        <p className="mt-2 text-ash">Old stories, read closely.</p>
        <p className="mt-6 text-sm text-lavender">© {year} Marginalia</p>
        </footer>
    );
}