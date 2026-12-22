import Link from 'next/link';
import { Icon, type IconName } from './icons';

type BannerAction = { label: string; href: string; icon: IconName; external?: boolean; outline?: boolean };
type PageBannerProps = { eyebrow?: string; title: string; description: string; variant?: 'split' | 'center' | 'compact'; actions?: BannerAction[] };

export function PageBanner({ eyebrow, title, description, variant = 'split', actions = [] }: PageBannerProps) {
  return <section className={`inner-banner ${variant === 'center' ? 'inner-banner-center' : ''}`}>
    <div className="reference-container">
      <div className="inner-banner-copy">
        {eyebrow && <div className="section-label">{eyebrow}</div>}
        <h1>{title}</h1>
        <p>{description}</p>
        {actions.length > 0 && <div className="inner-banner-actions">{actions.map((action) => <Link key={action.label} href={action.href} target={action.external ? '_blank' : undefined} rel={action.external ? 'noreferrer' : undefined} className={`button ${action.outline ? 'button-outline' : 'button-blue'}`}><Icon name={action.icon} size={17} /> {action.label}</Link>)}</div>}
      </div>
    </div>
  </section>;
}
