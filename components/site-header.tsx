'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { business, navItems } from '@/lib/site-data';
import { Icon } from './icons';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  return <>
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-md">
      <div className="container-wide flex h-[76px] items-center justify-between gap-6">
        <Link href="/" className="-ml-4 flex shrink-0 items-center sm:ml-0" aria-label="Suman Enterprises home">
          <Image src="/images/Suman Enterprises Service Logo.png" alt="Suman Enterprises" width={220} height={73} className="h-14 w-auto object-contain sm:h-16" priority />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => <div key={item.label} className="relative" onMouseEnter={() => item.children && setDropdown(item.label)} onMouseLeave={() => setDropdown(null)}>
            <Link href={item.href} className="flex items-center gap-1 rounded-full px-4 py-3 text-sm font-bold text-navy transition-colors hover:text-orange">
              {item.label}{item.children && <Icon name="chevron" size={14} />}
            </Link>
            {item.children && dropdown === item.label && <div className="absolute left-0 top-full w-56 rounded-2xl border border-slate-100 bg-white p-2 shadow-soft">
              {item.children.map((child) => <Link key={child.href} href={child.href} className="block rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-orange/10 hover:text-orange">{child.label}</Link>)}
            </div>}
          </div>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${business.phone}`} className="flex min-h-11 items-center gap-2 rounded-full border border-navy/30 px-4 text-sm font-extrabold text-navy transition-colors hover:border-orange hover:text-orange"><Icon name="phone" size={17} /> {business.phoneDisplay}</a>
          <a href={business.whatsapp} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 rounded-full bg-orange px-5 text-sm font-extrabold text-white shadow-lg shadow-orange/20 transition-transform hover:-translate-y-0.5"><Icon name="whatsapp" size={18} /> Enquire now</a>
        </div>
        <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-navy lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
      </div>
      {open && <div className="border-t border-slate-100 bg-white px-5 pb-5 pt-3 lg:hidden">
        {navItems.map((item) => <div key={item.label} className="border-b border-slate-100 last:border-0"><Link href={item.href} onClick={() => setOpen(false)} className="block py-3 text-base font-bold text-navy">{item.label}</Link>{item.children && <div className="grid grid-cols-2 gap-1 pb-3 pl-3">{item.children.map(child => <Link key={child.href} onClick={() => setOpen(false)} href={child.href} className="py-1 text-sm text-slate-500">{child.label}</Link>)}</div>}</div>)}
        <div className="mt-4 grid grid-cols-2 gap-3"><a href={`tel:${business.phone}`} className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-navy/20 text-sm font-bold text-navy"><Icon name="phone" size={16} /> Call</a><a href={business.whatsapp} target="_blank" rel="noreferrer" className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-orange text-sm font-bold text-white"><Icon name="whatsapp" size={16} /> WhatsApp</a></div>
      </div>}
    </header>
  </>;
}
