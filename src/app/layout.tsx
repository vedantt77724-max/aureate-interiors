import type {Metadata} from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'Aureate Interiors | Luxury Dark Grey Interior Design in Thane',
  description: 'Exquisite, high-end interior design services for modern living. Aureate Interiors specializes in dark-themed luxury residential and commercial transformations in Thane.',
  keywords: ['Interior Design Thane', 'Luxury Interiors', 'Dark Grey Home Decor', 'Modern Home Design India', 'Aureate Designs'],
  openGraph: {
    title: 'Aureate Interiors | We Design To Inspire',
    description: 'Transform your space with sophisticated dark-themed luxury interiors.',
    url: 'https://aureatedesigns.com',
    siteName: 'Aureate Interiors',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600',
        width: 1600,
        height: 900,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground flex flex-col min-h-screen">
        <FirebaseClientProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
