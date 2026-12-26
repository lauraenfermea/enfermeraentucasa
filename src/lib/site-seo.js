// Single public identity for the site and the services it describes.
export const SITE_URL = 'https://enfermeraentucasa.es';
export const BUSINESS_ID = `${SITE_URL}/#organization`;
export const BUSINESS_NAME = 'Enfermera en tu casa';
export const ZARAGOZA = {
  '@type': 'City',
  name: 'Zaragoza',
  containedInPlace: { '@type': 'AdministrativeArea', name: 'Aragón' },
};

export const absoluteUrl = (value) => new URL(value, `${SITE_URL}/`).href;
export const jsonLdString = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

export function homeStructuredData({ seo = {}, settings = {} } = {}) {
  const organization = {
    '@type': 'Organization',
    '@id': BUSINESS_ID,
    name: seo.businessName || BUSINESS_NAME,
    description: seo.aiSummary || 'Servicio de enfermería a domicilio en Zaragoza prestado por enfermeras colegiadas.',
    url: `${SITE_URL}/`,
    logo: absoluteUrl('/assets/logo.png'),
    telephone: (settings.phone || '+34747009388').replace(/\s/g, ''),
    email: settings.email || 'info@enfermeraentucasa.es',
    areaServed: ZARAGOZA,
    sameAs: ['https://share.google/jfi2BZwBHaDbi7EFt'],
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [organization, {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: organization.name,
      url: `${SITE_URL}/`,
      inLanguage: 'es-ES',
      publisher: { '@id': BUSINESS_ID },
    }],
  };
}

export function serviceStructuredData(item, metadata) {
  const url = absoluteUrl(`/${item.slug}`);
  const provider = { '@id': BUSINESS_ID, '@type': 'Organization', name: BUSINESS_NAME, url: `${SITE_URL}/` };
  // The visit guide is informational, not another clinical service.
  const isGuide = item.slug === 'enfermera-a-domicilio-zaragoza';
  const page = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    name: metadata.title,
    description: metadata.description,
    url,
    inLanguage: 'es-ES',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    publisher: provider,
  };
  if (!isGuide) page.mainEntity = {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: item.title,
    description: metadata.description,
    serviceType: item.title,
    provider,
    areaServed: ZARAGOZA,
    url,
  };
  return page;
}

export const contactMetadata = {
  title: 'Contacto | Enfermería a domicilio en Zaragoza',
  description: 'Contacta con Enfermera en tu casa por teléfono o WhatsApp para consultar una visita de enfermería a domicilio en Zaragoza, con cita previa.',
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: 'Contacto | Enfermería a domicilio en Zaragoza',
    description: 'Contacta con Enfermera en tu casa por teléfono o WhatsApp para consultar una visita de enfermería a domicilio en Zaragoza, con cita previa.',
    url: `${SITE_URL}/contact`, siteName: BUSINESS_NAME, locale: 'es_ES', type: 'website',
    images: [absoluteUrl('/assets/hero_bg.webp')],
  },
};
