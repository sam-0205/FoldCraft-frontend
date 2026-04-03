import type { Metadata } from 'next';
import '@fontsource/dm-serif-display';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import './globals.css';
import ThemeRegistry from '@/components/ThemeRegistry';
import MuiProviders from '@/components/MuiProviders';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'FoldCraft — The Art of Origami',
  description: 'Learn origami from beginner to expert. Step-by-step tutorials, video guides, and a vibrant community.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <MuiProviders>
            <Navbar />
            <main style={{ minHeight: 'calc(100vh - 68px)' }}>{children}</main>
            <Footer />
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  borderRadius: '12px',
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontWeight: 500,
                },
              }}
            />
          </MuiProviders>
        </ThemeRegistry>
      </body>
    </html>
  );
}
