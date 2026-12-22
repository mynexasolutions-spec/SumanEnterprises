'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { business, navItems } from '@/lib/site-data';
import { Icon } from './icons';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return <>
    <div className="announcement">
      <span><Icon name="phone" size={14} /> <span>Call<span className="announcement-long-label"> for urgent service</span>:</span> <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a></span>
      <span className="announcement-separator"> | </span>
      <span>24/7 Service<span className="announcement-long-label"> Availability</span> · Mumbai &amp; Thane</span>
    </div>
    <header className="site-header">
      <div className="reference-container header-inner">
        <Link href="/" className="brand" aria-label="Suman Enterprises home" onClick={() => setOpen(false)}>
          <Image src="/images/Suman Enterprises Logo Favicon.png" alt="" width={72} height={72} className="brand-logo" priority />
          <span className="brand-copy"><strong>Suman Enterprises</strong><small>Gas Stove · Hob · Cooking Range</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((link) => <Link href={link.href} key={link.href} aria-current={pathname === link.href ? 'page' : undefined}>{link.label}</Link>)}
          <Link href="/contact" className="nav-book">Book Now</Link>
          <a href={`tel:${business.phone}`} className="nav-call"><Icon name="phone" size={15} /> Call Now</a>
        </nav>
        <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} size={28} /></button>
      </div>
      {open && <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">
        {navItems.map((link) => <Link href={link.href} key={link.href} aria-current={pathname === link.href ? 'page' : undefined} onClick={() => setOpen(false)}>{link.label}</Link>)}
        <Link href="/contact" onClick={() => setOpen(false)}>Book Now</Link>
        <a className="mobile-call" href={`tel:${business.phone}`}><Icon name="phone" size={16} /> Call Now</a>
      </nav>}
    </header>
  </>;
}
