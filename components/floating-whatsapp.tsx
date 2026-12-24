import { business } from '@/lib/site-data';
import { Icon } from './icons';

export function FloatingWhatsapp() {
  return <div className="floating-contact">
    <a href={business.whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat with Suman Enterprises on WhatsApp" className="floating-chat"><Icon name="message" size={22} /></a>
    <a href={`tel:${business.phone}`} aria-label="Call Suman Enterprises" className="floating-call"><Icon name="phone" size={22} /></a>
  </div>;
}
