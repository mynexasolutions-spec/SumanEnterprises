import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/motion';
import { SectionHeading } from '@/components/section-heading';
import { Icon } from '@/components/icons';
import { PageBanner } from '@/components/page-banner';

export const metadata: Metadata = { title: 'About Us', description: 'Learn about Suman Enterprises and our doorstep gas stove, hob, and cooking range repair services across Mumbai and Thane.' };

const principles = [
  ['Listen first', 'We begin with the appliance, space, and problem you actually have.'],
  ['Keep it clear', 'You should know what the next step is before work begins.'],
  ['Stay connected', 'Our support continues after an installation or repair is complete.'],
] as const;

export default function AboutPage() {
  return <>
    <PageBanner variant="center" eyebrow="About Suman Enterprises" title="The people behind a better kitchen setup." description="We help households and businesses across Mumbai and Thane keep the cooking appliances they rely on working safely and reliably." actions={[{ label: 'Talk to our team', href: '/contact', icon: 'message', outline: true }]} />
    <section className="section-space"><div className="container-wide grid items-center gap-10 lg:grid-cols-2"><Reveal><div className="relative aspect-square w-full overflow-hidden rounded-[28px]"><Image src="/images/Professional Gas Safety Inspection Poster.png" alt="Professional gas appliance safety inspection" fill sizes="(max-width: 1024px) 100vw, 50vw" className="h-full w-full object-cover" /></div></Reveal><Reveal delay={.1}><div><SectionHeading align="left" eyebrow="A grounded way of working" title="Good kitchen support should feel straightforward." description="Suman Enterprises is focused on the everyday realities of cooking appliances: an installation that needs to be right, a burner that needs attention, or a hob that needs a proper clean. We bring appliance expertise and hands-on service together so you have one clear place to start." /><div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-orange/10 p-5"><Icon name="shield" size={27} /><h3 className="mt-4 font-extrabold text-navy">Safe, careful work</h3><p className="mt-2 text-sm leading-6 text-muted">We focus on considered service for the appliance in front of us.</p></div><div className="rounded-2xl bg-navy p-5 text-white"><Icon name="tools" size={27} /><h3 className="mt-4 font-extrabold">Practical expertise</h3><p className="mt-2 text-sm leading-6 text-white/80">Advice shaped around your kitchen, not a generic pitch.</p></div></div></div></Reveal></div></section>
    <section className="section-space bg-white"><div className="container-wide"><Reveal><SectionHeading eyebrow="Why choose us" title="The details matter." description="A few principles guide every service booking and doorstep visit." /></Reveal><div className="mt-10 grid gap-5 md:grid-cols-3">{principles.map(([title, description], index) => <Reveal key={title} delay={index * .06}><div className="rounded-2xl border border-slate-200 p-6"><div className="eyebrow">0{index + 1}</div><h3 className="display mt-6 text-2xl font-black text-navy">{title}</h3><p className="mt-3 leading-7 text-muted">{description}</p></div></Reveal>)}</div><div className="mt-10 text-center"><Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-orange px-6 text-sm font-extrabold text-white"><Icon name="message" size={17} /> Talk to our team</Link></div></div></section>
  </>;
}
