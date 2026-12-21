import type { Metadata } from 'next';
import './globals.css';
import 'swiper/css';
import { MotionConfig } from 'framer-motion';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SiteMotion } from '@/components/site-motion';
import { FloatingWhatsapp } from '@/components/floating-whatsapp';

export const metadata: Metadata = {
  title: { default: 'Suman Enterprises | Gas Stoves, Hobs & Cooking Ranges', template: '%s | Suman Enterprises' },
  description: 'Gas stove, hob and cooking range sales, installation, service, repair and spare parts across Mumbai and Thane.',
  keywords: ['gas stove service Mumbai', 'gas hob repair Thane', 'cooking range installation Goregaon'],
  openGraph: { title: 'Suman Enterprises', description: 'Kitchen solutions for Mumbai and Thane.', type: 'website' },
  icons: {
    icon: '/images/Suman Enterprises Logo Favicon.png',
    shortcut: '/images/Suman Enterprises Logo Favicon.png',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><MotionConfig reducedMotion="user"><SiteMotion /><SiteHeader /><main>{children}</main><SiteFooter /><FloatingWhatsapp /></MotionConfig></body></html>;
}
