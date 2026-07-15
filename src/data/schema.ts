/**
 * JSON-LD structured data. Emits Product, Organization, FAQPage, BreadcrumbList,
 * and WebSite as a single @graph. Only claims we can back are included
 * (no aggregateRating/review until genuine; no price until confirmed).
 */
import type { Dict, Locale } from '../i18n/config';
import { localeUrl } from '../i18n/config';
import { product, contact, internationalOffices } from './site';

export function buildSchema(dict: Dict, locale: Locale, site: string | URL | undefined, ogImage: string) {
  const origin = site ? new URL(site).origin : 'https://nanoprocessor.net';
  const pageUrl = localeUrl(site, locale);
  const orgId = `${origin}/#organization`;
  const productId = `${origin}/#product`;

  const org = {
    '@type': 'Organization',
    '@id': orgId,
    name: 'Nano Processor',
    alternateName: 'Nano Processor — Biomedical Research and Development Co.',
    url: `${origin}/`,
    logo: `${origin}/images/logo.png`,
    email: contact.email,
    telephone: contact.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Level-9, Al-Haz Shamsuddin Mansion, 17 Moghbazar, New Eskaton Road',
      addressLocality: 'Dhaka',
      addressCountry: 'BD',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: contact.phone,
      contactType: 'customer support',
      email: contact.email,
      areaServed: 'BD',
      availableLanguage: ['en', 'bn'],
    },
    location: internationalOffices.map((o) => ({
      '@type': 'Place',
      name: o.name,
      address: o.address,
    })),
  };

  const prod = {
    '@type': 'Product',
    '@id': productId,
    name: `${product.brand} ${product.model} Smart Body Composition Scale`,
    model: product.model,
    sku: product.sku,
    mpn: product.model,
    category: 'Body Composition Scale',
    description: dict.meta.description,
    image: [`${origin}${ogImage}`, `${origin}/images/product-front.png`],
    brand: { '@type': 'Brand', name: product.brand },
    manufacturer: { '@id': orgId },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Capacity', value: '180 kg / 400 lb' },
      { '@type': 'PropertyValue', name: 'Graduation', value: product.graduation },
      { '@type': 'PropertyValue', name: 'Connectivity', value: product.connectivity },
      { '@type': 'PropertyValue', name: 'Measurement method', value: 'Tetra-polar bioelectrical impedance analysis (BIA)' },
      { '@type': 'PropertyValue', name: 'Metrics', value: `${product.metricsCount} body-composition metrics` },
      { '@type': 'PropertyValue', name: 'Compatibility', value: 'iOS 11.0+, Android 6.0+' },
      { '@type': 'PropertyValue', name: 'Warranty', value: `${product.warrantyYears} years` },
    ],
  };

  const faq = {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: dict.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Smart Body Composition Scale', item: pageUrl },
    ],
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: `${origin}/`,
    name: 'Nano Processor',
    publisher: { '@id': orgId },
    inLanguage: locale,
  };

  return { '@context': 'https://schema.org', '@graph': [org, prod, faq, breadcrumb, website] };
}
