import { redirect } from 'next/navigation';
import { defaultLocale } from '@/i18n/get-dictionary';

// The site root sends visitors to the default (English) locale; the Arabic
// page lives at /ar. This mirrors the static site, where index.html was the
// English entry point.
export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
