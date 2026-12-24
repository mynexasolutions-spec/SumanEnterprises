'use client';

import { FormEvent, useEffect, useState } from 'react';
import { business } from '@/lib/site-data';

const serviceOptions = ['Gas Stove Repair', 'Gas Hob Repair', 'Cooking Range Service', 'Deep Cleaning', 'Appliance Installation', 'Service & Maintenance', 'General enquiry'] as const;

export function BookingForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  const [service, setService] = useState<(typeof serviceOptions)[number]>('Gas Stove Repair');
  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get('service');
    if (serviceOptions.includes(requestedService as (typeof serviceOptions)[number])) {
      setService(requestedService as (typeof serviceOptions)[number]);
    }
  }, []);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hello Suman Enterprises, I would like to book a service. Name: ${data.get('name')}. Phone: ${data.get('phone')}. Area: ${data.get('area')}. Service: ${data.get('service')}. Details: ${data.get('details') || 'Not provided'}.`;
    setSent(true);
    window.open(`${business.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }
  return <form onSubmit={submit} className={`rounded-[28px] bg-white p-6 shadow-soft sm:p-8 ${compact ? '' : 'border border-slate-200'}`}><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-bold text-navy">Full name<input name="name" required className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition-colors focus:border-orange" placeholder="Your name" /></label><label className="text-sm font-bold text-navy">Phone number<input name="phone" type="tel" required className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition-colors focus:border-orange" placeholder="Your phone number" /></label><label className="text-sm font-bold text-navy">Area / locality<input name="area" required className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition-colors focus:border-orange" placeholder="e.g. Goregaon West" /></label><label className="text-sm font-bold text-navy">Service needed<select name="service" value={service} onChange={(event) => setService(event.target.value as (typeof serviceOptions)[number])} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition-colors focus:border-orange">{serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></label><label className="text-sm font-bold text-navy sm:col-span-2">What do you need help with?<textarea name="details" rows={4} className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal outline-none transition-colors focus:border-orange" placeholder="Tell us a little about the appliance or issue" /></label></div><button type="submit" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-orange px-6 text-sm font-extrabold text-white shadow-lg shadow-orange/20 transition-transform hover:-translate-y-0.5">{sent ? 'Opening WhatsApp…' : 'Send enquiry on WhatsApp'}</button><p className="mt-3 text-xs text-muted">Your enquiry opens in WhatsApp so you can send it directly to our team.</p></form>;
}
