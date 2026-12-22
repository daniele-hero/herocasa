import type { Metadata } from 'next';
import { sans, serif } from '@/lib/fonts';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/lib/routing';
import { COMUNI } from '@/lib/comuni';
import '../globals.css';

// Same hours as the Google Business profiles.
const OPENING_HOURS = [
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '19:00' },
  { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '18:00' },
];
const officeAddress = (addressLocality: string, postalCode: string) => ({
  '@type': 'PostalAddress',
  addressLocality,
  postalCode,
  addressRegion: 'VR',
  addressCountry: 'IT',
});

const SITE_URL = 'https://herocasa.it';


const LOCALE_OG: Record<string, string> = { it: 'it_IT', en: 'en_US', de: 'de_DE' };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: 'meta' });

  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = `${SITE_URL}/${l}`;
  languages['x-default'] = `${SITE_URL}/${routing.defaultLocale}`;

  return {
    title: t('title'),
    description: t('description'),
    keywords: [
      'gestione affitti brevi Lago di Garda',
      'property management Lago di Garda',
      'gestione Airbnb Garda',
      'affitti brevi Bardolino',
      'affitti brevi Sirmione',
      'affitti brevi Lazise',
      'affitti brevi Peschiera del Garda',
      'affitti brevi Desenzano del Garda',
      'affitti brevi Castelnuovo del Garda',
      'gestione seconde case Garda',
      'CIN affitti brevi',
      'SUAP affitti brevi',
    ],
    authors: [{ name: 'Herocasa' }],
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `${SITE_URL}/${locale}`,
      siteName: 'Herocasa',
      locale: LOCALE_OG[locale] ?? 'it_IT',
      type: 'website',
      images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: 'Herocasa — Gestione affitti brevi sul Lago di Garda' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: [`${SITE_URL}/og-image.jpg`],
    },
    icons: {
      icon: '/favicon.png',
      apple: '/apple-touch-icon.png',
    },
    other: {
      // Local SEO / GEO tags — anchors the business to the Lake Garda area
      // for map-pack and "near me" style queries.
      'geo.region': 'IT-VR',
      'geo.placename': 'Lago di Garda',
      'geo.position': '45.5636;10.6417',
      ICBM: '45.5636, 10.6417',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  // The provider's messages are serialized into every page: leave out the texts of the 45 comune
  // pages, each of which gets its own from the server (ComunePage's `content`).
  const allMessages = await getMessages();
  const { list: _comuneTexts, ...zoneLabels } = allMessages.zonePages as Record<string, unknown>;
  const messages = { ...allMessages, zonePages: zoneLabels } as typeof allMessages;

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['RealEstateAgent', 'LocalBusiness'],
    name: 'Herocasa',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og-image.jpg`,
    description:
      'Property management e gestione affitti brevi per proprietari di seconde case sul Lago di Garda. Gestione completa: burocrazia (CIN, SUAP), ospiti, pulizie, prezzi, rendiconti trasparenti.',
    email: 'info@herocasa.it',
    telephone: '+39 366 369 5252',
    vatID: '05244200233',
    priceRange: '€€€',
    // The provinces around the lake, then every comune with a landing page.
    areaServed: [
      ...['Provincia di Verona', 'Provincia di Brescia', 'Provincia di Mantova', 'Provincia autonoma di Trento'].map((name) => ({ '@type': 'AdministrativeArea', name })),
      ...Object.values(COMUNI).map((c) => ({ '@type': 'City', name: c.name })),
    ],
    // Offices in Peschiera del Garda (main) and Castelnuovo del Garda: town only, no street
    // address on the site (the owner's choice; the Castelnuovo office is a private home).
    address: officeAddress('Peschiera del Garda', '37019'),
    geo: { '@type': 'GeoCoordinates', latitude: COMUNI['peschiera-del-garda'].pos[0], longitude: COMUNI['peschiera-del-garda'].pos[1] },
    openingHoursSpecification: OPENING_HOURS,
    department: [
      {
        '@type': ['RealEstateAgent', 'LocalBusiness'],
        name: 'Herocasa – Castelnuovo del Garda',
        url: SITE_URL,
        telephone: '+39 366 369 5252',
        email: 'info@herocasa.it',
        address: officeAddress('Castelnuovo del Garda', '37014'),
        openingHoursSpecification: OPENING_HOURS,
      },
    ],
    sameAs: ['https://www.instagram.com/herocasa_affitti/', 'https://www.facebook.com/p/Herocasa-Affitti-Brevi-61556602923760/'],
  };

  return (
    <html lang={locale} className={`${serif.variable} ${sans.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#1E4D42" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      </head>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
