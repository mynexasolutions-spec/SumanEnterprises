import Image from 'next/image';
import { BadgeCheck, CalendarDays, Check, ChevronDown, Flame, Mail, MapPin, Menu, MessageCircle, Phone, Settings, ShieldCheck, Sparkles, Wrench, X } from 'lucide-react';

type IconProps = { size?: number; strokeWidth?: number };

const icons = { badge: BadgeCheck, calendar: CalendarDays, check: Check, chevron: ChevronDown, flame: Flame, mail: Mail, menu: Menu, message: MessageCircle, pin: MapPin, phone: Phone, settings: Settings, shield: ShieldCheck, sparkles: Sparkles, tools: Wrench, whatsapp: MessageCircle, close: X };

export type IconName = keyof typeof icons;

export function Icon({ name, size = 22, strokeWidth = 1.8 }: IconProps & { name: keyof typeof icons }) {
  if (name === 'whatsapp') {
    const iconSize = size + 6;
    return <Image src="/icon/whatsapp.png" alt="" width={iconSize} height={iconSize} className="object-contain" aria-hidden="true" />;
  }

  const LucideIcon = icons[name];
  return <LucideIcon size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}
