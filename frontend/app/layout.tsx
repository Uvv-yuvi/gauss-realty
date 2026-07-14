import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gauss Realty — Immersive 3D Property Tours',
  description: 'Experience photorealistic 3D virtual tours powered by Gaussian Splatting technology. Browse premium properties and walk through them before you visit.',
  keywords: ['real estate', 'virtual tour', '3D', 'Gaussian Splatting', 'property'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body className="min-h-screen bg-[#0a0a0f] text-white antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
