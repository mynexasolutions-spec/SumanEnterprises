import type { Metadata } from 'next';
import './globals.css';
import 'swiper/css';
import { MotionConfig } from 'framer-motion';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { FloatingWhatsapp } from '@/components/floating-whatsapp';
import { PageTransition } from '@/components/page-transition';
import { SmoothScroll } from '@/components/smooth-scroll';

export const metadata: Metadata = {
  title: { default: 'Suman Enterprises | Gas Stove, Hob & Cooking Range Repairs', template: '%s | Suman Enterprises' },
  description: 'Expert gas stove, hob, and cooking range repair, deep cleaning, installation, and doorstep service across Mumbai and Thane.',
  keywords: ['gas stove repair Mumbai', 'gas hob service Thane', 'cooking range repair Goregaon'],
  openGraph: { title: 'Suman Enterprises', description: 'Repair and doorstep service for gas stoves, hobs, and cooking ranges across Mumbai and Thane.', type: 'website' },
  icons: {
    icon: '/images/Suman Enterprises Logo Favicon.png',
    shortcut: '/images/Suman Enterprises Logo Favicon.png',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><MotionConfig reducedMotion="user"><SmoothScroll /><SiteHeader /><PageTransition>{children}</PageTransition><SiteFooter /><FloatingWhatsapp /></MotionConfig></body></html>;
}
