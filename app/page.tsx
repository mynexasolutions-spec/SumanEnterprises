import Image from 'next/image';
import Link from 'next/link';
import { BookingForm } from '@/components/booking-form';
import { Icon } from '@/components/icons';
import { Reveal } from '@/components/motion';
import { business, frequentlyAskedQuestions, services, serviceSteps, testimonials } from '@/lib/site-data';

const advantages = [
  { icon: 'tools', title: 'Experienced Technicians', description: 'Hands-on experience with gas stoves, hobs and cooking ranges.' },
  { icon: 'pin', title: 'Doorstep Service', description: 'Convenient appliance care at your home across Mumbai and Thane.' },
  { icon: 'calendar', title: 'Same-Day Service', description: 'Prompt appointments when available in your area.' },
  { icon: 'shield', title: 'Careful Work', description: 'Practical diagnosis, careful servicing and clear communication.' },
] as const;

export default function HomePage() {
  return <>
    <section className="hero">
      <div className="reference-container hero-grid">
        <Reveal className="hero-copy">
          <h1>Expert <span className="blue-text">Gas Stove, Hob</span> &amp; <span className="teal-text">Cooking Range</span> Repairs in Mumbai &amp; Thane</h1>
          <p>Professional repair, deep cleaning, and installation for gas stoves, hobs, and cooking ranges. Experienced technicians bring reliable service right to your doorstep.</p>
          <div className="hero-actions">
            <a className="button button-blue" href={`tel:${business.phone}`}><Icon name="phone" size={16} /> Call Now: {business.phoneDisplay}</a>
            <a className="button button-outline" href={business.whatsappLink} target="_blank" rel="noreferrer"><Icon name="message" size={17} /> WhatsApp Us</a>
          </div>
          <div className="hero-badges">
            <span className="hero-badge badge-warm"><Icon name="pin" size={15} /> Doorstep Service</span>
            <span className="hero-badge badge-teal"><Icon name="calendar" size={15} /> 24/7 Availability</span>
            <span className="hero-badge badge-blue"><Icon name="sparkles" size={15} /> Same-Day Service*</span>
          </div>
        </Reveal>
        <Reveal className="hero-photo" delay={0.1}><Image src="/images/Suman Enterprises Hob Installation Service.png" alt="Technician servicing a gas hob" fill priority sizes="(max-width: 767px) 100vw, 50vw" className="h-full w-full object-cover" /></Reveal>
      </div>
    </section>

    <section className="service-summary" aria-label="Service highlights">
      <div className="reference-container summary-grid">
        <div><strong>24/7</strong><span>Service Availability</span></div>
        <div><strong>Doorstep</strong><span>Service at Home</span></div>
        <div><strong>Expert</strong><span>Technicians</span></div>
        <div><strong>Same-Day*</strong><span>Service Available</span></div>
      </div>
    </section>
    <div className="benefit-strip"><div className="reference-container benefit-strip-inner">{['Experienced technicians', 'Repair, cleaning & installation', 'Doorstep visits', 'Mumbai & Thane'].map((item) => <span key={item}><Icon name="check" size={14} /> {item}</span>)}</div></div>

    <section className="services-section" id="services"><div className="reference-container">
      <Reveal className="section-heading"><div className="section-label">What We Fix</div><h2>Our Professional Services</h2><p>Expert care for the cooking appliances you use every day.</p></Reveal>
      <div className="service-filter">Gas Stove, Hob &amp; Cooking Range</div>
      <div className="service-grid">{services.map((service, index) => <Reveal key={service.title} className="reveal-card" delay={(index % 3) * 0.07}><article className="reference-service-card">
        <div className="service-image"><Image src={service.image} alt={service.title} fill sizes="(max-width: 767px) 50vw, 33vw" className="h-full w-full object-cover" /></div>
        <div className="service-body"><h3>{service.title}</h3><p>{service.description}</p><div className="service-actions"><Link href="/services">Learn More</Link><Link href="/contact">Book Now</Link></div></div>
      </article></Reveal>)}</div>
    </div></section>

    <section className="why-section" id="why"><div className="reference-container why-grid">
      <Reveal className="why-photo"><Image src="/images/Professional Gas Safety Inspection Poster.png" alt="Technician inspecting a gas appliance" fill sizes="(max-width: 767px) 100vw, 45vw" className="h-full w-full object-cover" /></Reveal>
      <Reveal delay={0.08}><div className="section-label">Why Choose Us</div><h2>Your Kitchen Deserves the Best</h2><p className="section-intro">We bring experienced service and convenient doorstep support to every job.</p>
        <div className="advantages-grid">{advantages.map((item, index) => <Reveal key={item.title} className="reveal-card" delay={index * 0.06}><article className="advantage"><span className="advantage-icon"><Icon name={item.icon} size={20} /></span><h3>{item.title}</h3><p>{item.description}</p></article></Reveal>)}</div>
      </Reveal>
    </div></section>

    <section className="booking-strip"><div className="reference-container booking-strip-inner"><div><strong>Doorstep service across Mumbai &amp; Thane</strong><span>Call us or book on WhatsApp for a convenient visit.</span></div><a href={business.whatsappLink} target="_blank" rel="noreferrer">Book Now</a></div></section>

    <section className="process-section" id="process"><div className="reference-container"><Reveal className="section-heading"><div className="section-label">How It Works</div><h2>3 Easy Steps to Get Serviced</h2><p>From booking to service — we make it straightforward.</p></Reveal>
      <div className="process-grid">{serviceSteps.map((step, index) => <Reveal key={step.title} delay={index * 0.07}><article className="process-step"><div className="process-image"><Image src={step.image} alt="" fill sizes="(max-width: 767px) 100vw, 33vw" className="h-full w-full object-cover" /></div><span className="step-number">{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></article></Reveal>)}</div>
    </div></section>

    <section className="reviews-section" id="reviews"><div className="reference-container"><Reveal className="section-heading"><div className="section-label">Customer Reviews</div><h2>What Our Customers Say</h2><p>Service for homes and kitchens across Mumbai and Thane.</p></Reveal>
      <div className="reviews-grid">{testimonials.map((review, index) => <Reveal key={review.name} className="reveal-card" delay={index * 0.07}><figure className="review-card"><div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“{review.quote}”</blockquote><figcaption><span className="review-avatar">{review.name.charAt(0)}</span><strong>{review.name}</strong></figcaption></figure></Reveal>)}</div>
    </div></section>

    <section className="faq-section" id="faq"><div className="reference-container faq-grid"><div className="faq-photo"><Image src="/images/Modern Kitchen Cooktop with Blue Flames.png" alt="Gas cooktop in a kitchen" fill sizes="(max-width: 767px) 100vw, 45vw" className="h-full w-full object-cover" /></div><div><div className="section-label">FAQ</div><h2>Frequently Asked Questions</h2><p className="section-intro">Everything you need to know about our services.</p><div className="faq-list">{frequentlyAskedQuestions.slice(0, 4).map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></div></div></section>

    <section className="cta-section"><div className="reference-container cta-inner"><div><h2>Ready for a Kitchen Fix?</h2><p>Call Suman Enterprises — available across Mumbai &amp; Thane.</p></div><a href={`tel:${business.phone}`}><Icon name="phone" size={16} /> Call {business.phoneDisplay}</a></div></section>

    <section className="contact-section" id="contact"><div className="reference-container"><div className="section-label">Contact Us</div><h2>Book a Service</h2><div className="contact-grid"><div className="contact-info"><div className="contact-image"><Image src="/images/Suman Enterprises Hob Installation Service.png" alt="Gas appliance technician at work" fill sizes="(max-width: 767px) 100vw, 45vw" className="h-full w-full object-cover" /></div><h3>Suman Enterprises</h3><div className="contact-line"><Icon name="phone" size={20} /><span><strong>Phone / WhatsApp</strong><a href={`tel:${business.phone}`}>{business.phoneDisplay}</a></span></div><div className="contact-line"><Icon name="pin" size={20} /><span><strong>Address</strong>{business.address}</span></div><div className="contact-line"><Icon name="mail" size={20} /><span><strong>Email</strong><a href={`mailto:${business.email}`}>{business.email}</a></span></div><div className="contact-line"><Icon name="calendar" size={20} /><span><strong>Service Availability</strong>24/7 across Mumbai &amp; Thane</span></div></div><div className="contact-form"><h3>Send a Service Request</h3><BookingForm compact /></div></div><p className="availability-note">*Same-day service is subject to availability.</p></div></section>
  </>;
}
