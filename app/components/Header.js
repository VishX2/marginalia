import Link from "next/link";

const links = [
    { name: "Stories", href: "/stories" },
    { name: "Science", href: "/science" },
    { name: "Mystery", href: "/mystery" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export default function Header() {
    return (
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-graphite px-6 py-5 md:px-12">
        <Link href="/" className="font-display text-3xl font-semibold">
            Marginalia
        </Link>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-ash">
            {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-violet">
                {link.name}
            </Link>
            ))}
        </nav>
        </header>
    );
}