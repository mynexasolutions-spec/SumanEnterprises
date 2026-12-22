import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/motion';
import { PageBanner } from '@/components/page-banner';
import { ServiceCta } from '@/components/service-cta';
import { testimonials } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Customer Reviews',
  description: 'Read customer feedback on gas stove, hob, and cooking range services from Suman Enterprises in Mumbai and Thane.',
};

export default function ReviewsPage() {
  return <>
    <PageBanner variant="center" title="What our customers say." description="A few words from customers who have trusted Suman Enterprises with their kitchen appliances." actions={[{ label: 'Book a service', href: '/contact', icon: 'calendar' }]} />
    <section className="reviews-section"><div className="reference-container">
      <Reveal className="section-heading"><h2>Service that feels straightforward</h2><p>Feedback from homes and kitchens across Mumbai and Thane.</p></Reveal>
      <div className="reviews-grid">{testimonials.map((review, index) => <Reveal key={review.name} className="reveal-card" delay={index * 0.07}><figure className="review-card">
        <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“{review.quote}”</blockquote><figcaption><span className="review-avatar">{review.name.charAt(0)}</span><strong>{review.name}</strong></figcaption>
      </figure></Reveal>)}</div>
    </div></section>
    <section className="why-section"><div className="reference-container why-grid">
      <Reveal className="why-photo"><Image src="/images/Professional Gas Safety Inspection Poster.png" alt="Technician inspecting a gas appliance" fill sizes="(max-width: 767px) 100vw, 45vw" className="h-full w-full object-cover" /></Reveal>
      <Reveal><h2>Practical help, right at your doorstep</h2><p className="section-intro">Whether your gas stove needs attention, your hob needs a deep clean, or you’re arranging an installation, our team is here to help you take the next step.</p><div className="inner-banner-actions"><Link href="/services" className="button button-blue">Explore our services</Link></div></Reveal>
    </div></section>
    <ServiceCta />
  </>;
}
