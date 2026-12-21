import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/site-data';
import { ProductCard } from '@/components/product-card';
import { Reveal } from '@/components/motion';
import { SectionHeading } from '@/components/section-heading';
import { Icon } from '@/components/icons';
import { PageBanner } from '@/components/page-banner';

export const metadata: Metadata = { title: 'Products' };

export default function ProductsPage() {
  return <>
    <PageBanner eyebrow="Product range" title="Make room for better cooking." description="Gas stoves, hobs, cooking ranges and the spare parts to keep your kitchen moving." actions={[{ label: 'Ask about a product', href: '/contact', icon: 'calendar' }]} />
    <section className="section-space"><div className="container-wide"><Reveal><SectionHeading align="left" eyebrow="Find your fit" title="Cooking appliances for homes and businesses." description="Explore the categories we supply and support. Talk to us if you need help choosing the right setup." /></Reveal><div className="mt-10 grid gap-5 sm:grid-cols-2">{products.map((product, index) => <Reveal key={product.title} delay={index*.07}><ProductCard {...product} id={product.title.toLowerCase().replaceAll(' ', '-')} /></Reveal>)}</div></div></section>
    <section className="section-space bg-white"><div className="container-wide grid items-center gap-10 lg:grid-cols-2"><Reveal><div className="relative min-h-[420px] overflow-hidden rounded-[24px] bg-slate-100"><Image src="/images/Glossy Three-Burner Gas Cooktop.png" alt="Glossy three burner gas cooktop" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-8 transition-transform duration-700 hover:scale-105" /></div></Reveal><Reveal delay={.1}><div><SectionHeading align="left" eyebrow="Need a recommendation?" title="Tell us what your kitchen needs." description="Share your space, appliance type or current issue and our team can guide you towards a practical product or service enquiry." /><Link href="/contact" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-orange px-6 text-sm font-extrabold text-white"><Icon name="message" size={17} /> Start an enquiry</Link></div></Reveal></div></section>
  </>;
}
