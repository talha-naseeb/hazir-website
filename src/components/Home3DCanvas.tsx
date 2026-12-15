'use client';

import dynamic from 'next/dynamic';

const ScrollShiftScene = dynamic(() => import('./ScrollShiftScene'), {
  ssr: false,
});

export default function Home3DCanvas({ isRtl }: { isRtl: boolean }) {
  return <ScrollShiftScene isRtl={isRtl} />;
}
