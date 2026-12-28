import type { MetadataRoute } from 'next';

// PWA manifest — Hazir Concept 2 (Arabic ribbon ح pin) icons on navy.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Hazir — Smart Attendance',
    short_name: 'Hazir',
    description:
      'Hazir — calm Core HR, verified attendance, WPS payroll and an AI copilot for Gulf teams.',
    start_url: '/en',
    display: 'standalone',
    background_color: '#07162B',
    theme_color: '#07162B',
    icons: [
      {
        src: '/brand/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/brand/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/brand/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
