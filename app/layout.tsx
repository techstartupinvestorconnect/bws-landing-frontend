import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { HealthCheckOnMount } from '@/components/providers/HealthCheckOnMount';
import { getSiteTitle, SITE } from '@/config/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: getSiteTitle(),
  description: SITE.description,
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} dark scroll-smooth`} style={{ height: '100%', margin: 0 }}>
      <body className="bg-black text-white font-sans antialiased flex flex-col min-h-screen" style={{ overflowX: 'hidden' }} suppressHydrationWarning>
        <HealthCheckOnMount />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
