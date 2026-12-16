import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/src/components/Navbar/Navbar";
import { Providers } from "@/src/providers/Providers";
import { AuthGuard } from "@/src/components/AuthGuard";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "TerraForce testing assessment",
    description: "TerraForce testing assessment",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col justify-start">
                <Providers>
                    <AuthGuard>
                        <Navbar />
                        {children}
                    </AuthGuard>
                </Providers>
            </body>
        </html>
    );
}
