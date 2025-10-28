import type { Metadata } from 'next';
import { Mulish } from 'next/font/google';
import './globals.css';

const mulish = Mulish({
  variable: '--font-mulish',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mssinemastudio.com'),
  title: {
    default: 'MS Sinema Studio',
    template: '%s | MS Sinema Studio',
  },
  description:
    'MS Sinema Studio adalah studio fotografi profesional yang menghadirkan hasil foto berkualitas tinggi dengan konsep out of the box. Fokus pada kualitas, bukan kuantitas.',
  keywords: [
    'MS Sinema Studio',
    'studio foto Sawangan, Depok',
    'jasa fotografi',
    'fotografer profesional',
    'foto prewedding Sawangan, Depok',
    'foto wedding Sawangan, Depok',
    'photobooth Sawangan, Depok',
    'self photo Sawangan, Depok',
    'pas photo Sawangan, Depok',
    'photo produk Sawangan, Depok',
    'event photography Sawangan, Depok',
    'photo studio',
    'fotografi kreatif',
    'sinema fotografi',
  ],
  authors: [{ name: 'MS Sinema Studio', url: 'https://mssinemastudio.com' }],
  creator: 'MS Sinema Studio',
  publisher: 'MS Sinema Studio',

  openGraph: {
    type: 'website',
    url: 'https://mssinemastudio.com',
    title: 'MS Sinema Studio',
    description:
      'Studio fotografi profesional di Sawangan, Depok yang menghadirkan hasil foto unik, artistik, dan berkualitas tinggi.',
    siteName: 'MS Sinema Studio',
    images: [
      {
        url: '/images/seo/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MS Sinema Studio Preview',
      },
    ],
  },

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-96x96.png',
    apple: '/apple-touch-icon.png',
  },

  alternates: {
    canonical: 'https://mssinemastudio.com',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${mulish.className} antialiased`}>{children}</body>
    </html>
  );
}
