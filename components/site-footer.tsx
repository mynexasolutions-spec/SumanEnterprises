import Image from 'next/image';
import Link from 'next/link';
import { business, navItems } from '@/lib/site-data';
import { Icon } from './icons';

export function SiteFooter() {
  return <footer className="bg-navy-deep text-white">
    <div className="container-wide grid gap-10 py-14 md:grid-cols-[1.25fr_.75fr_1fr] md:gap-12">
      <div>
        <Link href="/" className="inline-flex items-center gap-3" aria-label="Suman Enterprises home">
          <Image src="/images/Suman Enterprises Logo Favicon.png" alt="" width={58} height={58} className="h-14 w-14 object-contain" />
          <span><span className="display block text-2xl font-black tracking-[-0.06em]">Suman Enterprises</span><span className="mt-1 block text-xs font-extrabold uppercase tracking-[0.08em] text-teal-200">Repair &amp; service specialists</span></span>
        </Link>
        <p className="mt-6 max-w-sm text-sm leading-7 text-white/80">Professional gas stove, hob and cooking range repair, deep cleaning, installation, and doorstep service across Mumbai and Thane.</p>
        <div className="mt-6 flex gap-3">
          <a href={business.whatsappLink} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-orange" aria-label="Chat on WhatsApp"><Icon name="whatsapp" size={19} /></a>
          <a href={`tel:${business.phone}`} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-orange" aria-label="Call Suman Enterprises"><Icon name="phone" size={19} /></a>
        </div>
      </div>

      <div>
        <h2 className="mb-5 text-sm font-extrabold uppercase tracking-[0.12em] text-white/90">Explore</h2>
        <div className="grid gap-3 text-sm text-white/80">
          {navItems.map((item) => <Link key={item.href} href={item.href} className="transition-colors hover:text-orange">{item.label}</Link>)}
          <Link href="/contact" className="transition-colors hover:text-orange">Contact</Link>
        </div>
      </div>

      <div>
        <h2 className="mb-5 text-sm font-extrabold uppercase tracking-[0.12em] text-white/90">Contact</h2>
        <div className="grid gap-4 text-sm leading-6 text-white/80">
          <a href={`tel:${business.phone}`} className="flex gap-3 transition-colors hover:text-orange"><Icon name="phone" size={18} /> {business.phoneDisplay}</a>
          <a href={`mailto:${business.email}`} className="flex gap-3 break-all transition-colors hover:text-orange"><Icon name="mail" size={18} /> {business.email}</a>
          <div className="flex gap-3"><Icon name="pin" size={18} /><span>{business.address}</span></div>
        </div>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="container-wide flex flex-col justify-between gap-2 py-5 text-xs text-white/75 sm:flex-row"><span>© {new Date().getFullYear()} Suman Enterprises. All rights reserved.</span><span>Serving Mumbai &amp; Thane · 24/7 Service Availability</span></div>
    </div>
  </footer>;
}
