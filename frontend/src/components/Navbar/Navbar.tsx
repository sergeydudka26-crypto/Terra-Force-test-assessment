"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    const links = [
        { href: "/", label: "Home" },
        { href: "/cars", label: "Cars" },
        { href: "/dealers", label: "Dealers" },
        { href: "/manufacturers", label: "Manufacturers" },
    ];

    return (
        <nav className="flex items-center justify-center p-2 gap-2">
            {links.map(({ href, label }) => {
                const isActive =
                    href === "/"
                        ? pathname === "/"
                        : pathname === href || pathname.startsWith(`${href}/`);

                return (
                    <Link
                        key={href}
                        href={href}
                        aria-current={isActive ? "page" : undefined}
                        className={isActive ? "font-bold text-blue-400" : ""}
                    >
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}
