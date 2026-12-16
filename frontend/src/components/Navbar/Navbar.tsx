"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import { Button } from "@mui/material";

export default function Navbar() {
    const pathname = usePathname();
    const { isAuthenticated, logout } = useAuth();

    const links = [
        { href: "/", label: "Home" },
        { href: "/cars", label: "Cars" },
        { href: "/dealers", label: "Dealers" },
        { href: "/manufacturers", label: "Manufacturers" },
    ];

    if (!isAuthenticated) return null;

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
                        className={isActive ? "font-bold text-blue-700" : ""}
                    >
                        {label}
                    </Link>
                );
            })}
            <Button onClick={logout} variant="outlined" size="small" sx={{ ml: 2 }}>
                Logout
            </Button>
        </nav>
    );
}
