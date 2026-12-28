import type { Metadata } from 'next';
import { Suspense } from 'react';
import './globals.css';
import Sidebar from '@/src/components/Sidebar/Sidebar';
import Navbar from '@/src/components/Navbar/Navbar';
import { Providers } from '@/src/providers/Providers';
import { AuthGuard } from '@/src/components/Auth/AuthGuard';
import { Box } from '@mui/material';
import Loading from '@/src/components/Loading/Loading';

export const metadata: Metadata = {
  title: 'TerraForce testing assessment',
  description: 'TerraForce testing assessment',
};

export const instant = false;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className="min-h-full flex">
        <Providers>
          <Suspense fallback={<Loading />}>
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
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
