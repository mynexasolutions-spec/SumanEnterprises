import Image from 'next/image';
import { business } from '@/lib/site-data';

export function FloatingWhatsapp() {
  return <a href={business.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Suman Enterprises on WhatsApp" className="floating-whatsapp fixed bottom-5 right-5 z-50 rounded-full transition-transform duration-200 hover:scale-110 focus-visible:outline-none sm:bottom-7 sm:right-7">
    <span aria-hidden="true" className="floating-whatsapp-ring absolute inset-0 rounded-full" />
    <Image src="/icon/whatsapp.png" alt="" width={60} height={60} className="relative h-[52px] w-[52px] object-contain drop-shadow-[0_7px_16px_rgba(7,23,47,0.24)] sm:h-[60px] sm:w-[60px]" priority />
  </a>;
}
