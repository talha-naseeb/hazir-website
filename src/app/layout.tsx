// Root layout is a pass-through: the <html> element (with its per-locale
// lang/dir attributes) is rendered by src/app/[lang]/layout.tsx, which is
// the App Router pattern for localized root layouts.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
