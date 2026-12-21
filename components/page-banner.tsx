import Image from 'next/image';
import Link from 'next/link';
import { Icon, type IconName } from './icons';

type BannerAction = { label: string; href: string; icon: IconName; external?: boolean; outline?: boolean };

type PageBannerProps = {
  eyebrow: string;
  title: string;
  description: string;
  variant?: 'split' | 'center' | 'compact';
  actions?: BannerAction[];
};

export function PageBanner({ eyebrow, title, description, variant = 'split', actions = [] }: PageBannerProps) {
  const isCenter = variant === 'center';
  const isCompact = variant === 'compact';
  const heightClass = isCompact ? 'min-h-[350px]' : 'min-h-[470px] sm:min-h-[520px]';

  return <section className={`relative isolate overflow-hidden bg-navy text-white ${heightClass}`}>
    <Image src="/images/Modern Kitchen Cooktop with Blue Flames.png" alt="Modern kitchen cooktop with blue flames" fill sizes="100vw" className="-z-20 object-cover object-center" />
    <div className={`absolute inset-0 -z-10 ${isCenter ? 'bg-[linear-gradient(180deg,rgba(7,23,47,.58),rgba(7,23,47,.94))]' : 'bg-[linear-gradient(90deg,rgba(7,23,47,.98)_0%,rgba(7,23,47,.88)_38%,rgba(7,23,47,.35)_72%,rgba(7,23,47,.12)_100%)]'}`} />
    <div className={`container-wide relative flex ${heightClass} items-center ${isCenter ? 'justify-center text-center' : ''}`}>
      <div className={`${isCenter ? 'mx-auto max-w-3xl' : 'max-w-2xl'} ${isCompact ? 'py-16' : 'py-20 sm:py-24'}`}>
        <div className="eyebrow text-orange-light">{eyebrow}</div>
        <h1 className={`${isCompact ? 'text-4xl sm:text-6xl' : 'text-5xl sm:text-7xl'} display mt-4 font-bold leading-[1.02] text-balance`}>{title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">{description}</p>
        {actions.length > 0 && <div className={`mt-8 flex flex-wrap gap-3 ${isCenter ? 'justify-center' : ''}`}>
          {actions.map((action) => <Link key={action.label} href={action.href} target={action.external ? '_blank' : undefined} rel={action.external ? 'noreferrer' : undefined} className={`flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-extrabold transition-transform hover:-translate-y-0.5 ${action.outline ? 'border border-white/35 text-white hover:border-orange hover:text-orange' : 'bg-orange text-white shadow-lg shadow-orange/25'}`}><Icon name={action.icon} size={18} /> {action.label}</Link>)}
        </div>}
      </div>
    </div>
  </section>;
}
