import type { Metadata, Viewport } from 'next';
import './globals.css';
import PwaRegister from './pwa-register';
import StudioQuickNav from '@/components/studio-quick-nav';

export const metadata: Metadata = {
  title: 'Monthree AI Animator',
  description: 'Studio créatif d’animation IA 2D et 3D',
  applicationName: 'Monthree AI Animator',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'Monthree',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: '/monthree-icon.svg',
    apple: '/monthree-icon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#09090f',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><PwaRegister /><StudioQuickNav />{children}</body></html>;
}
