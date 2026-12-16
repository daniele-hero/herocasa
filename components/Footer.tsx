'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { openCookieBanner, trackContact } from './CookieBanner';
import { PUBLISHED_GUIDES, guidePath } from '@/lib/guide-links';
import type { Locale } from '@/lib/routing';

export default function Footer() {
  const t = useTranslations('footer');
  const n = useTranslations('nav');
  const c = useTranslations('contact');
  const cb = useTranslations('cookieBanner');
  const locale = useLocale() as Locale;
  const g = useTranslations('guides');
  const s = useTranslations('services');
  const svc = s.raw('list') as Array<{ title: string }>;

  return (
    <footer className="bg-[var(--shadow)] pt-15 pb-8" style={{ padding: '60px var(--gutter) 32px', color: 'var(--paper-70)', fontSize: '13px' }}>
      <div className="max-w-[1440px] mx-auto grid gap-10 pb-10 border-b border-[var(--paper-40)] md:grid-cols-4 lg:grid-cols-[4fr_3fr_2fr_3fr_3fr]">
        {/* Tablet: logo on its own row above the four link columns; desktop: five columns. */}
        <div className="md:col-span-4 lg:col-span-1">
          <div className="inline-flex mb-5">
            {/* Transparent PNG (448px copy of logo.png) — no background wrapper, sits directly on dark footer */}
            <img
              src="/logo-nav.png"
              alt="Herocasa — Affitti brevi"
              width={448}
              height={290}
              loading="lazy"
              className="h-[96px] w-auto block"
            />
          </div>
          <p className="max-w-[34ch]">{t('tagline')}</p>
        </div>
        <div>
          <h3 className="serif font-medium text-[20px] text-[var(--paper)] mb-4">{t('servicesTitle')}</h3>
          <ul className="list-none flex flex-col gap-2">
            {svc.slice(0, 5).map((it, i) => (
              <li key={i}><a href={`/${locale}#servizi`} className="transition-colors hover:text-[var(--gold)]">{it.title}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="serif font-medium text-[20px] text-[var(--paper)] mb-4">{t('infoTitle')}</h3>
          <ul className="list-none flex flex-col gap-2">
            <li><a href={`/${locale}#processo`} className="transition-colors hover:text-[var(--gold)]">{n('process')}</a></li>
            <li><a href={`/${locale}#immobili`} className="transition-colors hover:text-[var(--gold)]">{n('properties')}</a></li>
            <li><a href={`/${locale}#zone`} className="transition-colors hover:text-[var(--gold)]">{n('zones')}</a></li>
            <li><a href={`/${locale}#faq`} className="transition-colors hover:text-[var(--gold)]">{n('faq')}</a></li>
            <li><a href={`/${locale}#contatti`} className="transition-colors hover:text-[var(--gold)]">{n('contact')}</a></li>
          </ul>
        </div>
        {PUBLISHED_GUIDES.length > 0 && (
          <div>
            <h3 className="serif font-medium text-[20px] text-[var(--paper)] mb-4">{g('title')}</h3>
            <ul className="list-none flex flex-col gap-2">
              {PUBLISHED_GUIDES.map((guide) => (
                <li key={guide.id}><Link href={guidePath(locale, guide)} className="transition-colors hover:text-[var(--gold)]">{guide.label[locale]}</Link></li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <h3 className="serif font-medium text-[20px] text-[var(--paper)] mb-4">{t('contactTitle')}</h3>
          <ul className="list-none flex flex-col gap-2">
            <li><a href="mailto:info@herocasa.it?subject=Richiesta%20valutazione%20immobile" className="transition-colors hover:text-[var(--gold)]">info@herocasa.it</a></li>
            <li><a href="tel:+393663695252" className="transition-colors hover:text-[var(--gold)]">+39 366 369 5252</a></li>
            <li>
              <a
                href="https://wa.me/393663695252?text=Ciao%2C%20vorrei%20una%20valutazione%20per%20la%20mia%20casa%20sul%20Garda"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact('footer-whatsapp')}
                className="transition-colors hover:text-[var(--gold)]"
              >
                WhatsApp ↗
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/herocasa_affitti/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[var(--gold)]">Instagram ↗</a>
              {' · '}
              <a href="https://www.facebook.com/p/Herocasa-Affitti-Brevi-61556602923760/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[var(--gold)]">Facebook ↗</a>
            </li>
            <li className="whitespace-pre-line">{c('hours')}</li>
          </ul>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto mt-6 flex flex-wrap justify-between gap-6 text-[11px] max-sm:text-[12px] leading-[1.6] tracking-[0.08em] uppercase" style={{ color: 'var(--paper-60)' }}>
        <div>
          {t('legal')} · <Link href={`/${locale}/dati-societari`} className="transition-colors hover:text-[var(--gold)]">{t('company')}</Link>
        </div>
        <div>
          <Link href={`/${locale}/privacy`} className="transition-colors hover:text-[var(--gold)]">{t('privacy')}</Link> · <Link href={`/${locale}/cookie`} className="transition-colors hover:text-[var(--gold)]">{t('cookies')}</Link> · <Link href={`/${locale}/termini`} className="transition-colors hover:text-[var(--gold)]">{t('terms')}</Link> ·{' '}
          <button type="button" onClick={openCookieBanner} className="transition-colors hover:text-[var(--gold)] underline-offset-2">
            {cb('preferencesLink')}
          </button>
        </div>
      </div>
    </footer>
  );
}
