'use client';

import { useTranslations } from 'next-intl';
import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react';
import { useEffect, useLayoutEffect, useRef } from 'react';
import Reveal from './Reveal';

function AnimatedNumber({ value }: { value: string }) {
  // Parse leading number, keep prefix/suffix around it
  const match = value.match(/^([^\d-]*)(-?[\d.,]+)(.*)$/);
  if (!match) return <>{value}</>;
  const [, prefix, num, suffix] = match;
  // "5.000" / "5,000" are thousands, not decimals: count up to 5000 and print it with the same separator.
  const thousands = /^\d{1,3}([.,]\d{3})+$/.test(num) ? num.match(/[.,]/)![0] : null;
  const clean = thousands ? parseInt(num.replace(/[.,]/g, ''), 10) : parseFloat(num.replace(',', '.'));
  const isFloat = !Number.isInteger(clean);
  // Start at the real value so the static HTML (read by Google and AI crawlers) shows the true number.
  const mv = useMotionValue(clean);
  const display = useTransform(mv, (v) => {
    if (isFloat) return v.toFixed(1);
    const n = Math.round(v).toString();
    return thousands ? n.replace(/\B(?=(\d{3})+(?!\d))/g, thousands) : n;
  });
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const skip = useRef(false);

  // After hydration, reset to 0 so visitors see it count up when it comes into view.
  // Exception: page restored mid-scroll with the counter already on screen — keep the final number, no flicker.
  useLayoutEffect(() => {
    const r = ref.current?.getBoundingClientRect();
    if (window.scrollY > 0 && r && r.top < window.innerHeight && r.bottom > 0) skip.current = true;
    else mv.set(0);
  }, [mv]);

  useEffect(() => {
    if (inView && !skip.current) {
      const controls = animate(mv, clean, { duration: 1.4, ease: [0, 0, 0.2, 1] });
      return controls.stop;
    }
  }, [inView, clean, mv]);

  return (
    <span ref={ref}>
      {prefix}
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}

export default function TrustBar() {
  const t = useTranslations();
  const items = t.raw('trustBar') as Array<{ value: string; label: string }>;

  return (
    <section
      className="border-t border-b border-[var(--olive-15)] bg-[var(--marble)]"
      style={{ padding: '40px var(--gutter)' }}
    >
      <div className="max-w-[1440px] mx-auto grid gap-8 md:grid-cols-4 md:gap-4">
        {items.map((it, i) => (
          <Reveal key={i} delay={i * 0.1} y={20} className="flex flex-col gap-1.5">
            <div className="serif text-[var(--olive)] leading-none" style={{ fontSize: 'clamp(32px, 3.6vw, 48px)' }}>
              <AnimatedNumber value={it.value} />
            </div>
            <div className="text-[12px] max-sm:text-[13px] tracking-[0.14em] uppercase text-[var(--stone)]">{it.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
