import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import {
  getDictionary,
  getPagesDictionary,
  isLocale,
  locales,
} from '@/i18n/get-dictionary';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import RevealProvider from '@/components/RevealProvider';
import RippleProvider from '@/components/RippleProvider';
import ArcticRippleField from '@/components/ArcticRippleField';
import Home3DCanvas from '@/components/Home3DCanvas';
import '../globals.css';

export const viewport: Viewport = {
  themeColor: '#07162B',
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL('https://hazir.online'),
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: 'Hazir',
    manifest: '/manifest.webmanifest',
    icons: {
      icon: [
        { url: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
        { url: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      apple: [{ url: '/apple-icon.png', sizes: '1024x1024', type: 'image/png' }],
    },
    openGraph: {
      type: 'website',
      siteName: 'Hazir',
      locale: lang === 'ar' ? 'ar_SA' : 'en_US',
      url: `https://hazir.online/${lang}`,
      title: dict.meta.title,
      description: dict.meta.description,
      images: [
        {
          url: '/brand/hazir-logo-navy.png',
          width: 1024,
          height: 512,
          alt: 'Hazir — Smart Attendance',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.title,
      description: dict.meta.description,
      images: ['/brand/hazir-logo-navy.png'],
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const pages = getPagesDictionary(lang);

  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Tajawal:wght@400;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://hazir.online/#organization',
                  name: 'Hazir',
                  url: 'https://hazir.online',
                  logo: 'https://hazir.online/brand/hazir-logo-navy.png',
                  image: 'https://hazir.online/brand/hazir-icon.png',
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://hazir.online/#website',
                  name: 'Hazir',
                  url: 'https://hazir.online',
                  publisher: { '@id': 'https://hazir.online/#organization' },
                },
              ],
            }),
          }}
        />
        <SmoothScrollProvider>
          <RippleProvider />
          <RevealProvider />
          <ArcticRippleField isRtl={lang === 'ar'} />
          <Header dict={dict} pages={pages} lang={lang} />
          <main className="site-3d-shell">
            <Home3DCanvas isRtl={lang === 'ar'} />
            {children}
          </main>
          <Footer dict={dict} pages={pages} lang={lang} />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
