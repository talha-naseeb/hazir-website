import { notFound } from 'next/navigation';
import { getDictionary, isLocale, type Locale } from '@/i18n/get-dictionary';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Pricing from '@/components/Pricing';
import DemoSection from '@/components/DemoSection';
import Footer from '@/components/Footer';

export default async function LangPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  // Runtime guard for anything outside generateStaticParams' two locales.
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <>
      <Header dict={dict} lang={lang} />
      <main>
        <Hero dict={dict} />
        <Features dict={dict} />
        <HowItWorks dict={dict} />
        <Pricing dict={dict} />
        <DemoSection dict={dict} />
      </main>
      <Footer dict={dict} lang={lang} />
    </>
  );
}
