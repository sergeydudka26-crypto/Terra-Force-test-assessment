import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Sidebar from '@/src/components/Sidebar/Sidebar';
import Navbar from '@/src/components/Navbar/Navbar';
import { Providers } from '@/src/providers/Providers';
import { AuthGuard } from '@/src/components/AuthGuard';
import { Box } from '@mui/material';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'TerraForce testing assessment',
  description: 'TerraForce testing assessment',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex">
        <Providers>
          <AuthGuard>
            <Sidebar />
            <Box
              component="main"
              sx={{
                flexGrow: 1,
                display: 'flex',
                flexDirection: 'column',
                height: '100vh',
                overflow: 'hidden',
                backgroundColor: 'background.default',
              }}
            >
              <Navbar />
              <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 3, color: 'text.primary' }}>
                {children}
              </Box>
            </Box>
          </AuthGuard>
        </Providers>
      </body>
    </html>
  );
}
