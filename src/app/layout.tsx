import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'DATASYSTEMS - Software Development & IT Consulting',
    template: '%s | DATASYSTEMS',
  },
  description:
    'Kosovo-based software development and IT services for government, healthcare, and banking. Custom applications, managed infrastructure, and system integration.',
  keywords: [
    'software development Kosovo',
    'IT services Kosovo',
    'custom software Prishtina',
    'government IT solutions',
    'healthcare information system',
    'banking software Kosovo',
    'IT consulting Balkans',
  ],
  authors: [{ name: 'DATASYSTEMS LLC' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'DATASYSTEMS',
    title: 'DATASYSTEMS - Software Development & IT Consulting',
    description:
      'Kosovo-based software development and IT services for government, healthcare, and banking.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
