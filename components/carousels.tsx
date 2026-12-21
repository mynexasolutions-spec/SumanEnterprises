'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, A11y } from 'swiper/modules';
import { products, testimonials } from '@/lib/site-data';
import { ProductCard } from './product-card';

export function ProductCarousel() {
  return <Swiper
    modules={[Autoplay, A11y]}
    autoplay={{ delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true }}
    spaceBetween={18}
    slidesPerView={1.15}
    breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 4 } }}
    className="!overflow-visible"
  >
    {products.map((product) => <SwiperSlide key={product.title}><ProductCard {...product} /></SwiperSlide>)}
  </Swiper>;
}

export function TestimonialCarousel() {
  return <Swiper
    modules={[Autoplay, A11y]}
    autoplay={{ delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true }}
    spaceBetween={18}
    slidesPerView={1.08}
    breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
    className="!overflow-visible"
  >
    {testimonials.map((item) => <SwiperSlide key={item.name} className="h-auto"><figure className="h-full rounded-[18px] border border-slate-200 bg-white p-6 shadow-sm"><div className="flex gap-1 text-orange" aria-label="5 star rating">★★★★★</div><blockquote className="mt-4 text-base leading-7 text-navy">“{item.quote}”</blockquote><figcaption className="mt-5 border-t border-slate-100 pt-4 text-sm font-extrabold text-navy">{item.name}</figcaption></figure></SwiperSlide>)}
  </Swiper>;
}
