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
    title: dict.meta.title,
    description: dict.meta.description,
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      images: ['/brand/shiftly-logo-full.png'],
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
        <SmoothScrollProvider>
          <RippleProvider />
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
