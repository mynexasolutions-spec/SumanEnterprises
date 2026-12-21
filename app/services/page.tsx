import type { Metadata } from 'next';
import Link from 'next/link';
import { services, business } from '@/lib/site-data';
import { ServiceCard } from '@/components/service-card';
import { Reveal } from '@/components/motion';
import { SectionHeading } from '@/components/section-heading';
import { Icon } from '@/components/icons';
import { PageBanner } from '@/components/page-banner';

export const metadata: Metadata = { title: 'Services' };

export default function ServicesPage() {
  return <>
    <PageBanner eyebrow="Sales, service, repair" title="Care for the heart of your kitchen." description="From precise installation to thoughtful troubleshooting, Suman Enterprises helps your appliances work the way they should." actions={[{ label: 'Book a service', href: '/contact', icon: 'calendar' }]} />
    <section className="section-space"><div className="container-wide"><Reveal><SectionHeading eyebrow="What we do" title="A complete support system for your appliances." description="Choose the service you need and tell us a little about the job. We will take it from there." /></Reveal><div className="mt-10 grid gap-5 md:grid-cols-2">{services.map((service, index) => <Reveal key={service.title} delay={index*.06}><ServiceCard service={service} id={service.title.split(' ')[0].toLowerCase()} /></Reveal>)}</div></div></section>
    <section className="section-space bg-navy text-white"><div className="container-wide grid items-center gap-8 lg:grid-cols-[1fr_auto]"><div><div className="eyebrow">A local team for local kitchens</div><h2 className="display mt-3 max-w-2xl text-4xl font-bold sm:text-5xl">Clear communication. Careful work. Better peace of mind.</h2><p className="mt-5 max-w-xl leading-7 text-white/65">Reach Suman Enterprises by phone or WhatsApp for an appointment across {business.areas}.</p></div><div className="flex flex-wrap gap-3"><a href={`tel:${business.phone}`} className="flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-extrabold text-navy"><Icon name="phone" size={17} /> {business.phoneDisplay}</a><a href={business.whatsapp} target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-2 rounded-full bg-orange px-6 text-sm font-extrabold text-white"><Icon name="whatsapp" size={17} /> WhatsApp us</a></div></div></section>
  </>;
}
