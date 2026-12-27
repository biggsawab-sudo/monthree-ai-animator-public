import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Monthree AI Animator',
  description: 'Studio créatif d’animation IA 2D et 3D',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
