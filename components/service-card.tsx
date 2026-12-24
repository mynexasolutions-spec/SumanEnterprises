import Image from 'next/image';
import Link from 'next/link';
import { business, services } from '@/lib/site-data';
import { Icon } from './icons';

export function ServiceCard({ service, id }: { service: (typeof services)[number]; id?: string }) {
  return <article id={id} className="reference-service-card service-page-card">
    <div className="service-image"><Image src={service.image} alt={service.title} fill sizes="(max-width: 1279px) 50vw, 33vw" className="h-full w-full object-cover" /></div>
    <div className="service-body"><h3>{service.title}</h3><p>{service.description}</p><div className="service-actions"><Link href={`${business.whatsapp}?text=${encodeURIComponent(`Hello Suman Enterprises, I want to book ${service.title.toLowerCase().endsWith('service') ? service.title : `${service.title} service`}.`)}`} target="_blank"><Icon name="calendar" size={16} /> Book a service</Link></div></div>
  </article>;
}
