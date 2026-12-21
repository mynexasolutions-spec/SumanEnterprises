'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Icon } from './icons';

export function ProductCard({ title, subtitle, image, accent, id }: { title: string; subtitle: string; image: string; accent?: string; id?: string }) { return <motion.article id={id} whileHover={{ y: -6 }} whileTap={{ scale: .985 }} transition={{ type: 'spring', stiffness: 280, damping: 22 }} className="group overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-orange/40 hover:shadow-soft"><div className="relative aspect-[1.35] overflow-hidden bg-slate-50"><Image src={image} alt={title} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-contain p-5 transition-transform duration-500 group-hover:scale-105" /></div><div className="flex items-end justify-between gap-3 p-5"><div><h3 className="display text-xl font-bold text-navy">{title}</h3><p className="mt-1 text-sm font-semibold text-orange">{subtitle}</p>{accent && <p className="mt-3 text-sm leading-6 text-muted">{accent}</p>}</div><Link href="/contact" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange text-white transition-transform group-hover:scale-105" aria-label={`Enquire about ${title}`}><Icon name="whatsapp" size={18} /></Link></div></motion.article>; }
