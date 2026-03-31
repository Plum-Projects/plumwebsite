import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '../../i18n/routing';
import Navbar from '../../components/navbar';
import Footer from '../../components/footer';
import Providers from '../../components/providers';
import '../globals.css';
import { ReactNode } from 'react';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  let t;
  try {
    t = await getTranslations({ locale, namespace: 'Index' });
  } catch (e) {
    // fallback if translation throws (e.g., unsupported locale handled below)
    return { title: 'Plum Studio', description: 'Minecraft Plugins' };
  }

  return {
    title: {
      template: '%s | Plum Studio',
      default: t('title'),
    },
    description: t('subtitle'),
    icons: {
      icon: '/logo.png',
    },
    openGraph: {
      title: 'Plum Studio',
      description: 'Premium Minecraft plugins with unparalleled support.',
      type: 'website',
    }
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }
 
  // Providing all messages to the client side is the easiest way to get started
  const messages = await getMessages();
 
  return (
    <html lang={locale} className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=VT323&family=Inter:wght@300;400;500;600;700&family=Rajdhani:wght@400;500;600;700&family=Exo+2:wght@300;400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased min-h-screen flex flex-col relative bg-background text-foreground selection:bg-[#6d28d9]/30">
        {/* === BACKGROUND SCENE === */}
        <div className="bg-scene">
          {/* Hero banner texture */}
          <div className="absolute inset-0"
            style={{ backgroundImage: "url('/hero-banner.png')", backgroundSize: 'cover', backgroundPosition: 'center top', opacity: 0.18 }} />
          {/* Glow blobs */}
          <div className="bg-blob-1" />
          <div className="bg-blob-2" />
          <div className="bg-blob-3" />
          {/* Grid overlay */}
          <div className="bg-grid" />
          {/* Scanline sweep */}
          <div className="bg-scanline" />
          {/* Floating particles */}
          <div className="bg-particles">
            <div className="particle particle-1" />
            <div className="particle particle-2" />
            <div className="particle particle-3" />
            <div className="particle particle-4" />
            <div className="particle particle-5" />
            <div className="particle particle-6" />
            <div className="particle particle-7" />
            <div className="particle particle-8" />
          </div>
        </div>

        <NextIntlClientProvider messages={messages}>
          <Providers>
            <Navbar />
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
              {children}
            </main>
            <Footer />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
