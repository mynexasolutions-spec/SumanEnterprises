import type { Metadata } from 'next';
import Image from 'next/image';
import { Reveal } from '@/components/motion';
import { PageBanner } from '@/components/page-banner';
import { ServiceCta } from '@/components/service-cta';
import { frequentlyAskedQuestions } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers about gas stove, hob, and cooking range repair, doorstep service areas, booking, and availability in Mumbai and Thane.',
};

export default function FaqPage() {
  return <>
    <PageBanner variant="center" title="How can we help?" description="Find answers about our services, doorstep visits, and booking an appointment with Suman Enterprises." actions={[{ label: 'Contact our team', href: '/contact', icon: 'message', outline: true }]} />
    <section className="faq-section"><div className="reference-container faq-grid">
      <Reveal className="faq-photo"><Image src="/images/Modern Kitchen Cooktop with Blue Flames.png" alt="Gas cooktop in a kitchen" fill sizes="(max-width: 767px) 100vw, 45vw" className="h-full w-full object-cover" /></Reveal>
      <Reveal delay={0.08}><h2>Frequently asked questions</h2><p className="section-intro">Select a question to see the answer.</p>
        <div className="faq-list">{frequentlyAskedQuestions.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div>
      </Reveal>
    </div></section>
    <ServiceCta />
  </>;
}
