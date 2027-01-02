import { notFound } from 'next/navigation';
import {
  getDictionary,
  getPagesDictionary,
  isLocale,
  type Locale,
} from '@/i18n/get-dictionary';
import Hero from '@/components/Hero';
import MotionSections from '@/components/MotionSections';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Pricing from '@/components/Pricing';
import CtaBanner from '@/components/CtaBanner';

export default async function LangPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const pages = getPagesDictionary(lang);

  return (
    <>
      <Hero dict={dict} lang={lang} />
      <MotionSections lang={lang} />
      <Features dict={dict} pages={pages} lang={lang} />
      <HowItWorks dict={dict} />
      <Pricing dict={dict} lang={lang} />
      <CtaBanner pages={pages} lang={lang} />
    </>
  );
}
