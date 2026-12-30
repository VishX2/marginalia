import Link from "next/link";
import { Sparkle } from "lucide-react";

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
        <Link href="/" className="flex items-center gap-2 font-display text-3xl font-semibold">
            <Sparkle size={22} aria-hidden="true" className="fill-violet text-violet drop-shadow-[0_0_6px_var(--color-violet)]" />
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