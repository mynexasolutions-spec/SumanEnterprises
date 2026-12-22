import type { Metadata } from 'next';
import Image from 'next/image';
import { Reveal } from '@/components/motion';
import { PageBanner } from '@/components/page-banner';
import { ServiceCta } from '@/components/service-cta';
import { Icon } from '@/components/icons';
import { serviceSteps } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Our Service Process',
  description: 'See how to book a doorstep gas stove, hob, or cooking range service with Suman Enterprises in Mumbai and Thane.',
};

export default function ProcessPage() {
  return <>
    <PageBanner variant="center" title="A simple way to get your kitchen back on track." description="From your first message to the service visit, we make getting help for your cooking appliance straightforward." actions={[{ label: 'Book a service', href: '/contact', icon: 'calendar' }]} />
    <section className="process-section"><div className="reference-container">
      <Reveal className="section-heading"><h2>Three steps to doorstep service</h2><p>Tell us what you need, and we’ll help arrange the next step.</p></Reveal>
      <div className="process-grid process-page-grid">{serviceSteps.map((step, index) => <Reveal key={step.title} delay={index * 0.07}><article className="process-step">
        <div className="process-image"><Image src={index === 0 ? serviceSteps[2].image : step.image} alt="" fill sizes="(max-width: 767px) 100vw, 33vw" className="h-full w-full object-cover" /></div>
        <span className="step-number">{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p>
      </article></Reveal>)}</div>
    </div></section>
    <section className="section-space"><div className="reference-container why-grid">
      <Reveal><h2 className="display text-3xl font-bold sm:text-4xl">Have your details ready</h2><p className="section-intro">Share your appliance type, the issue you’re experiencing, your locality, and a convenient time. A photo can help explain the problem when you contact us on WhatsApp.</p></Reveal>
      <Reveal delay={0.08}><div className="advantages-grid">
        <article className="advantage"><span className="advantage-icon"><Icon name="pin" size={20} /></span><h3>Doorstep visits</h3><p>Service across Mumbai and Thane, subject to availability in your area.</p></article>
        <article className="advantage"><span className="advantage-icon"><Icon name="calendar" size={20} /></span><h3>Flexible booking</h3><p>Ask about a convenient appointment. Same-day service may be available.</p></article>
      </div></Reveal>
    </div></section>
    <ServiceCta />
  </>;
}
