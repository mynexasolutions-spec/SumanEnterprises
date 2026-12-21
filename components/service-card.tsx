import Link from 'next/link';
import { services } from '@/lib/site-data';
import { Icon } from './icons';

export function ServiceCard({ service, id }: { service: (typeof services)[number]; id?: string }) { return <article id={id} className="group rounded-[18px] border border-slate-200 bg-white p-5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-orange/40 hover:shadow-soft"><div className="mb-7 grid h-11 w-11 place-items-center rounded-xl bg-orange/10 text-orange transition-colors group-hover:bg-orange group-hover:text-white"><Icon name={service.icon as 'tools' | 'settings' | 'flame' | 'shield'} size={23} /></div><h3 className="display text-xl font-bold text-navy">{service.title}</h3><p className="mt-3 text-sm leading-6 text-muted">{service.description}</p><Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-orange"><Icon name="calendar" size={16} /> Book a service</Link></article>; }
