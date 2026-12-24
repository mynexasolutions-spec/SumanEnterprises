import type { Metadata } from 'next';
import Link from 'next/link';
import { business } from '@/lib/site-data';
import { BookingForm } from '@/components/booking-form';
import { Icon } from '@/components/icons';
import { PageBanner } from '@/components/page-banner';

export const metadata: Metadata = { title: 'Book a Service' };

export default function ContactPage() {
  return <>
    <PageBanner variant="compact" eyebrow="Get in touch" title="Let’s get your kitchen moving again." description="Tell us what you need and send your enquiry on WhatsApp. You can also call us directly." actions={[{ label: 'Chat on WhatsApp', href: business.whatsappLink, icon: 'whatsapp', external: true }, { label: `Call ${business.phoneDisplay}`, href: `tel:${business.phone}`, icon: 'phone', outline: true }]} />
    <section className="section-space"><div className="container-wide grid gap-10 lg:grid-cols-[1.1fr_.7fr]"><BookingForm /><div className="lg:pt-5"><div className="eyebrow">Contact details</div><h2 className="display mt-3 text-4xl font-black text-navy">Suman Enterprises</h2><div className="mt-7 grid gap-5"><a href={`tel:${business.phone}`} className="flex gap-4"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange/10 text-orange"><Icon name="phone" size={19} /></div><div><p className="text-sm font-bold text-navy">Phone / WhatsApp</p><p className="mt-1 text-sm text-muted">{business.phoneDisplay}</p></div></a><a href={`mailto:${business.email}`} className="flex gap-4"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange/10 text-orange"><Icon name="mail" size={19} /></div><div><p className="text-sm font-bold text-navy">Email</p><p className="mt-1 break-all text-sm text-muted">{business.email}</p></div></a><div className="flex gap-4"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange/10 text-orange"><Icon name="pin" size={19} /></div><div><p className="text-sm font-bold text-navy">Office address</p><p className="mt-1 text-sm leading-6 text-muted">{business.address}</p></div></div></div><div className="mt-8 rounded-2xl bg-orange/10 p-6"><p className="text-sm font-bold text-navy">Need a quick answer?</p><p className="mt-2 text-sm leading-6 text-muted">WhatsApp us with a photo of the appliance or issue and we’ll have the right context to start with.</p><Link href={business.whatsappLink} className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-orange"><Icon name="whatsapp" size={16} /> Open WhatsApp</Link></div></div></div></section>
  </>;
}
