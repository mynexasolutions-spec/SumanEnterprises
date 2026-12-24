import type { Metadata } from 'next';
import { business, services } from '@/lib/site-data';
import { ServiceCard } from '@/components/service-card';
import { Reveal } from '@/components/motion';
import { SectionHeading } from '@/components/section-heading';
import { Icon } from '@/components/icons';
import { PageBanner } from '@/components/page-banner';

export const metadata: Metadata = { title: 'Gas Stove, Hob & Cooking Range Services', description: 'Explore gas stove, hob, and cooking range repair, deep cleaning, installation, and maintenance services in Mumbai and Thane.' };

export default function ServicesPage() {
  return <>
    <PageBanner eyebrow="Gas stove · hob · cooking range" title="Professional kitchen appliance service, at your doorstep." description="From precise installation to deep cleaning and practical troubleshooting, Suman Enterprises helps your appliances work the way they should across Mumbai and Thane." actions={[{ label: 'Book a service', href: '/contact', icon: 'calendar' }, { label: 'Call Now', href: `tel:${business.phone}`, icon: 'phone', outline: true }]} />
    <section className="section-space"><div className="container-wide"><Reveal><SectionHeading eyebrow="What we fix & service" title="The right help for the appliance in front of you." description="Tell us what is happening and our team will help with the next step." /></Reveal><div className="service-page-grid mt-10 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">{services.map((service, index) => <Reveal key={service.title} className="reveal-card" delay={index * .06}><ServiceCard service={service} id={service.title.toLowerCase().replaceAll(' ', '-')} /></Reveal>)}</div></div></section>
    <section className="section-space bg-navy text-white"><div className="container-wide grid items-center gap-8 lg:grid-cols-[1fr_auto]"><div><div className="eyebrow text-orange-light">A local team for local kitchens</div><h2 className="display mt-3 max-w-2xl text-4xl font-black leading-[1.05] tracking-[-0.05em] sm:text-5xl">Clear communication. Careful work. Better peace of mind.</h2><p className="mt-5 max-w-xl leading-7 text-white/70">Reach Suman Enterprises by phone or WhatsApp for an appointment across {business.areas}.</p></div><div className="flex flex-wrap gap-3"><a href={`tel:${business.phone}`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-extrabold text-navy"><Icon name="phone" size={17} /> {business.phoneDisplay}</a><a href={business.whatsappLink} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-orange px-6 text-sm font-extrabold text-white"><Icon name="whatsapp" size={17} /> WhatsApp Us</a></div></div></section>
  </>;
}
