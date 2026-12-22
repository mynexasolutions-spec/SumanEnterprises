import Link from 'next/link';
import { business } from '@/lib/site-data';
import { Icon } from './icons';

export function ServiceCta() {
  return <section className="cta-section">
    <div className="reference-container cta-inner">
      <div><h2>Ready to book a service?</h2><p>Talk to our team about a doorstep visit in Mumbai or Thane.</p></div>
      <Link href="/contact"><Icon name="calendar" size={16} /> Book a Service</Link>
      <a href={`tel:${business.phone}`}><Icon name="phone" size={16} /> Call {business.phoneDisplay}</a>
    </div>
  </section>;
}
