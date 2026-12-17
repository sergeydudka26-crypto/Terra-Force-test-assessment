import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/src/components/Sidebar/Sidebar";
import { Providers } from "@/src/providers/Providers";
import { AuthGuard } from "@/src/components/AuthGuard";
import { Box } from "@mui/material";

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
            <body className="min-h-full flex">
                <Providers>
                    <AuthGuard>
                        <Sidebar />
                        <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: '#0B0C0E', color: '#F4F5F6', minHeight: '100vh' }}>
                            {children}
                        </Box>
                    </AuthGuard>
                </Providers>
            </body>
        </html>
    );
}
