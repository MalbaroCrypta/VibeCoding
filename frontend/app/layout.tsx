import './globals.css';
import { Header } from '@/components/header';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: 'VibeCommerce - Modern E-commerce',
  description: 'Fast, mobile-first e-commerce with multi-gateway checkout.',
  openGraph: {
    title: 'VibeCommerce',
    description: 'Modern commerce storefront'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
