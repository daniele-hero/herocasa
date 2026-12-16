import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import PolicyLayout from '@/components/PolicyLayout';
import { setRequestLocale } from 'next-intl/server';
import { policyMetadata } from '@/lib/policy-metadata';

/**
 * Company details required by art. 2250 c.c. and art. 35 DPR 633/72.
 * Noindex (see policyMetadata): the owner wants the company and the brand kept apart in search.
 * TODO: REA number (company set up mid-December 2026, not assigned yet) (capital is fully paid up).
 */
// REA: null until assigned; each locale shows "being assigned" meanwhile.
const REA: string | null = null;
const ADDRESS = 'Via del Fante 9, 37014 Castelnuovo del Garda (VR)';
const VAT = '05244200233';

type Copy = { eyebrow: string; title: ReactNode; lede: string; updated: string; body: ReactNode };

const gold = (t: string) => <em className="italic text-[var(--gold-dark)]">{t}</em>;
const mail = <a href="mailto:info@herocasa.it">info@herocasa.it</a>;

const COPY = (locale: string): Copy =>
  ({
    it: {
      eyebrow: 'Dati societari',
      title: <>Chi c&apos;è {gold('dietro Herocasa.')}</>,
      lede: 'I dati della società che gestisce il marchio Herocasa e questo sito.',
      updated: '16 dicembre 2026',
      body: (
        <ul>
          <li>Herocasa è un marchio di <strong>DSM GROUP SRL</strong>, società unipersonale</li>
          <li>Sede legale: {ADDRESS}</li>
          <li>Registro Imprese di Verona, REA {REA ?? 'in corso di attribuzione'}</li>
          <li>Capitale sociale: € 10.000 interamente versato</li>
          <li>Partita IVA e codice fiscale: {VAT}</li>
          <li>Email: {mail}</li>
        </ul>
      ),
    },
    en: {
      eyebrow: 'Company details',
      title: <>The company {gold('behind Herocasa.')}</>,
      lede: 'Details of the company that runs the Herocasa brand and this website.',
      updated: '16 December 2026',
      body: (
        <ul>
          <li>Herocasa is a brand of <strong>DSM GROUP SRL</strong>, a single-member limited company</li>
          <li>Registered office: {ADDRESS}, Italy</li>
          <li>Verona Companies Register, REA {REA ?? 'being assigned'}</li>
          <li>Share capital: € 10,000 fully paid up</li>
          <li>VAT and tax code: IT{VAT}</li>
          <li>Email: {mail}</li>
        </ul>
      ),
    },
    de: {
      eyebrow: 'Firmendaten',
      title: <>Das Unternehmen {gold('hinter Herocasa.')}</>,
      lede: 'Die Angaben zum Unternehmen, das die Marke Herocasa und diese Website betreibt.',
      updated: '16. Dezember 2026',
      body: (
        <ul>
          <li>Herocasa ist eine Marke der <strong>DSM GROUP SRL</strong>, Einpersonengesellschaft mit beschränkter Haftung</li>
          <li>Sitz: {ADDRESS}, Italien</li>
          <li>Handelsregister Verona, REA {REA ?? 'in Zuteilung'}</li>
          <li>Stammkapital: 10.000 € vollständig eingezahlt</li>
          <li>USt-IdNr. und Steuernummer: IT{VAT}</li>
          <li>E-Mail: {mail}</li>
        </ul>
      ),
    },
  })[locale] ?? COPY('it');

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = COPY(locale);
  return policyMetadata(locale, 'dati-societari', c.eyebrow, c.lede);
}

export default async function CompanyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = COPY(locale);

  return (
    <PolicyLayout locale={locale} eyebrow={c.eyebrow} title={c.title} lede={c.lede} lastUpdated={c.updated}>
      {c.body}
    </PolicyLayout>
  );
}
