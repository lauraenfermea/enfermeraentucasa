import Link from 'next/link';
import { services } from '../../lib/local-services';
import { draftMode } from 'next/headers';
import fs from 'fs';
import path from 'path';
import { getClient } from '../../sanity/client';
import PageBuilder from '../../components/PageBuilder';
import FeaturesBand from '../../components/FeaturesBand';
import MapSection from '../../components/MapSection';
import intro from './desktop-intro.module.css';

// Load local JSON content (from custom admin panel)
function getSiteContent() {
  try {
    const filePath = path.join(process.cwd(), 'data', 'site-content.json');
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return null;
  }
}

// Merge JSON admin data into a Sanity block, so JSON always wins
function mergeBlockWithJson(block, siteContent) {
  if (!siteContent) return block;
  switch (block._type) {
    case 'services':
      return {
        ...block,
        title: siteContent.homePage?.servicesHeader?.title ?? block.title,
        servicesList: siteContent.services?.map(s => ({
          title: s.title,
          desc: s.desc,
          image: s.image,
          price: s.price,
        })) ?? block.servicesList,
      };
    case 'rates':
      return {
        ...block,
        title: siteContent.homePage?.ratesHeader?.title ?? block.title,
        ratesList: siteContent.rates ?? block.ratesList,
        bonosList: siteContent.bonos ?? block.bonosList,
      };
    case 'team':
      return {
        ...block,
        title: siteContent.team?.title ?? block.title,
        subtitle: siteContent.team?.subtitle ?? block.subtitle,
        teamMembers: siteContent.team?.members ?? block.teamMembers,
        bio: siteContent.team?.paragraphs ?? block.bio,
      };
    case 'reviews':
      return {
        ...block,
        reviewsList: siteContent.reviews ?? block.reviewsList,
      };
    case 'faq':
      return {
        ...block,
        faqsList: siteContent.faq?.map(f => ({
          question: f.question,
          answer: f.answer,
        })) ?? block.faqsList,
      };
    case 'hero':
      return {
        ...block,
        heading: siteContent.homePage?.hero?.heading ?? siteContent.hero?.heading ?? block.heading,
        body: siteContent.homePage?.hero?.body ?? siteContent.hero?.body ?? block.body,
        bgImage: siteContent.homePage?.hero?.bgImage ?? siteContent.hero?.bgImage ?? block.bgImage,
        badgeText: siteContent.homePage?.hero?.badgeText ?? siteContent.hero?.badgeText ?? block.badgeText,
        primaryCtaText: siteContent.homePage?.hero?.primaryCtaText ?? siteContent.hero?.primaryCtaText ?? block.primaryCtaText,
        primaryCtaUrl: siteContent.homePage?.hero?.primaryCtaUrl ?? siteContent.hero?.primaryCtaUrl ?? block.primaryCtaUrl,
        secondaryCtaText: siteContent.homePage?.hero?.secondaryCtaText ?? siteContent.hero?.secondaryCtaText ?? block.secondaryCtaText,
        secondaryCtaUrl: siteContent.homePage?.hero?.secondaryCtaUrl ?? siteContent.hero?.secondaryCtaUrl ?? block.secondaryCtaUrl,
      };
    case 'ctaBanner':
      return {
        ...block,
        title: siteContent.homePage?.ctaBanner?.title ?? block.title,
        desc: siteContent.homePage?.ctaBanner?.subtitle ?? block.desc,
      };
    default:
      return block;
  }
}


function MobileHome({ data, blocks }) {
  const reviews = (data?.reviews || []).filter(r => r.text);
  const hero = blocks.find(b => b._type === 'hero');
  return <div className="mobile-home">
    {hero && <PageBuilder blocks={[hero]} />}
    <PageBuilder blocks={blocks.filter(b=>b._type === "services")}/>

    <section className="mh-section"><div className="mh-trust">{[['icon-qualified-nurses.svg','Enfermeras colegiadas'],['icon-patient-safety.svg','Seguridad del paciente'],['icon-personal-care.svg','Asistencia personal'],['icon-emotional-support.svg','Con cita previa']].map(([icon,label])=><div key={label}><img src={'/assets/'+icon} alt=""/><span>{label}</span></div>)}</div></section>
    <section className="mh-section" id="mobile-rates"><h2>Tarifas y bonos</h2><p>Tarifas orientativas por intervención.</p><div className="mh-panel">{(data?.rates||[]).map(r=><details key={r.id}><summary><span>{r.title}</span><strong>{r.price}</strong></summary><p>{r.desc}</p><ul>{(r.features||[]).map(f=><li key={f}>{f}</li>)}</ul></details>)}</div><details className="mh-panel mh-bonos"><summary>Bonos de heparina</summary>{(data?.bonos||[]).map((b,i)=><div className="mh-bono" key={i}><span>{b.name}</span><strong>{b.price}/sesión · {b.total}</strong></div>)}<p>Consulta las condiciones antes de reservar.</p></details><a className="mh-button" href="https://wa.me/34747009388">Consultar presupuesto</a></section>
    <section className="mh-section"><h2>Lo que opinan nuestros pacientes</h2><div className="mh-reviews" tabIndex={0} aria-label="Reseñas, desliza para ver más">{reviews.map(r=><article key={r.id}><div className="mh-stars" aria-label={r.rating+' de 5 estrellas'}>{'★'.repeat(r.rating||0)}</div><p>{r.text}</p><strong>{r.name}</strong></article>)}</div><a className="mh-link" href="https://share.google/jfi2BZwBHaDbi7EFt">Ver opiniones en Google →</a></section>
    <PageBuilder blocks={blocks.filter(b=>['team','faq'].includes(b._type))}/>
    <section className="mh-section"><div className="mh-contact"><h2>¿Necesitas atención de enfermería en tu domicilio?</h2><a className="mh-button" href="https://wa.me/34747009388">Escríbenos por WhatsApp</a><a className="mh-button mh-outline" href="tel:+34747009388">Llamar ahora</a></div></section>
    <MapSection {...(data?.homePage?.mapSection || {})}/>
  </div>;
}

const desktopTrustItems = [
  ['icon-qualified-nurses.svg', 'Enfermeras colegiadas'],
  ['icon-patient-safety.svg', 'Seguridad del paciente'],
  ['icon-personal-care.svg', 'Asistencia personal'],
  ['icon-emotional-support.svg', 'Con cita previa'],
];

function DesktopIntro({ hero, settings }) {
  return (
    <section className={intro.intro} aria-labelledby="desktop-intro-title">
      <div className={intro.inner}>
        <div className={intro.split}>
          <div>
            <p className={intro.kicker}>Enfermera en tu casa</p>
            <h1 className={intro.title} id="desktop-intro-title">{hero.heading || 'Enfermera a domicilio en Zaragoza'}</h1>
            <p className={intro.lead}>Cuidados profesionales de enfermería sin salir de casa.</p>
            <p className={intro.body}>Curas, inyecciones, extracciones de sangre, cuidados de ostomías y seguimiento postoperatorio en tu domicilio.</p>
            <div className={intro.actions}>
              <a className={intro.primary} href={hero.primaryCtaUrl || 'https://wa.me/34747009388'} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
              <a className={intro.secondary} href={`tel:${(settings.phone || '+34747009388').replace(/[^+\d]/g, '')}`}>Llamar</a>
            </div>
            <div className={intro.links}>
              <a href="https://share.google/jfi2BZwBHaDbi7EFt" target="_blank" rel="noopener noreferrer">Opiniones en Google <span aria-hidden="true">↗</span></a>
              <Link href="/enfermera-a-domicilio-zaragoza">Nuestros cuidados</Link>
              <a href={hero.secondaryCtaUrl || 'mailto:info@enfermeraentucasa.es'}>Enviar email</a>
            </div>
          </div>
          <div className={intro.photo}>
            <img src="/assets/laura-y-karen-portada.webp" alt="Laura y Karen, enfermeras de Enfermera en tu casa" />
          </div>
        </div>
        <ul className={intro.trust}>
          {desktopTrustItems.map(([icon, label]) => (
            <li key={label}>
              <img src={`/assets/${icon}`} alt="" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default async function Home() {
  const isDraftMode = (await draftMode()).isEnabled;
  const siteContent = getSiteContent();
  let pageData = null;

  try {
    const fetchClient = getClient(isDraftMode);
    pageData = await fetchClient.fetch(
      `*[_type == "page" && slug.current == "home"][0]{
        title,
        pageBuilder
      }`
    );
  } catch (error) {
    console.error("Failed to fetch Sanity homepage data, falling back to defaults:", error);
  }

  const seo = siteContent?.seo || {};
  const settings = siteContent?.settings || {};

  // Comprehensive MedicalBusiness & AI Search JSON-LD Structured Data Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "LocalBusiness"],
    "name": seo.businessName || settings.siteName || "Enfermera en tu casa",
    "description": seo.metaDescription || "Atención de enfermería profesional a domicilio en Zaragoza",
    "image": "https://enfermeraentucasa.es/assets/logo.png",
    "@id": "https://enfermeraentucasa.es/#organization",
    "url": seo.canonicalUrl || "https://enfermeraentucasa.es",
    "telephone": settings.phone || "+34747009388",
    "email": settings.email || "info@enfermeraentucasa.es",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": seo.addressLocality || "Zaragoza",
      "addressRegion": seo.addressRegion || "Aragón",
      "postalCode": seo.postalCode || "50001",
      "addressCountry": "ES"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": Number(seo.latitude || 41.6504492),
      "longitude": Number(seo.longitude || -0.8827468)
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      "opens": "08:00",
      "closes": "22:00"
    },
    "knowsAbout": [
      "Enfermería a domicilio",
      "Curas de heridas y úlceras por presión",
      "Extracciones de sangre y analíticas a domicilio",
      "Inyectables y administración de medicación",
      "Control de constantes vitales",
      "Cuidados del recién nacido",
      "Sondas, drenajes y ostomías",
      "Cuidados de personas mayores a domicilio en Zaragoza"
    ],
    "disambiguatingDescription": seo.aiSummary || "Servicio sanitario certificado de enfermería a domicilio en Zaragoza",
    "sameAs": [
      "https://share.google/jfi2BZwBHaDbi7EFt"
    ]
  };

  const defaultBlocks = [
    { _type: 'hero',     ...(siteContent?.homePage?.hero || siteContent?.hero || {}) },
    { _type: 'services', title: siteContent?.homePage?.servicesHeader?.title, servicesList: siteContent?.services },
    { _type: 'rates',    title: siteContent?.homePage?.ratesHeader?.title, ratesList: siteContent?.rates, bonosList: siteContent?.bonos },
    { _type: 'team',     title: siteContent?.team?.title, subtitle: siteContent?.team?.subtitle, teamMembers: siteContent?.team?.members, bio: siteContent?.team?.paragraphs },
    { _type: 'faq',      faqsList: siteContent?.faq },
    { _type: 'reviews',  reviewsList: siteContent?.reviews },
    { _type: 'ctaBanner', ...(siteContent?.homePage?.ctaBanner || {}) },
  ];

  if (!pageData || !pageData.pageBuilder) {
    const heroBlock = defaultBlocks[0];
    const rest = defaultBlocks.slice(1);
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MobileHome data={siteContent} blocks={defaultBlocks} />
        <div className="desktop-home">
        <DesktopIntro hero={heroBlock} settings={settings} />
        <PageBuilder blocks={rest} />
        <section className="section" style={{background:'#eff5f1'}}><div className="container"><h2 className="section-title">Servicios de enfermería a domicilio en Zaragoza</h2><ul style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:'1rem',listStyle:'none',padding:0}}>{services.map(s => <li key={s.slug}><Link href={'/'+s.slug} style={{display:'block',padding:'1rem',background:'white',borderRadius:12,color:'#354b40'}}>{s.title}</Link></li>)}</ul></div></section>
        <MapSection {...(siteContent?.homePage?.mapSection || {})} />
        </div>
      </>
    );
  }

  const allBlocks = (pageData.pageBuilder || [])
    .filter(b => b._type !== 'blogSection')
    .map(b => mergeBlockWithJson(b, siteContent));

  const heroIndex = allBlocks.findIndex(b => b._type === 'hero');

  if (heroIndex !== -1) {
    const beforeHero = allBlocks.slice(0, heroIndex);
    const heroBlock  = allBlocks[heroIndex];
    const afterHero  = allBlocks.slice(heroIndex + 1);
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MobileHome data={siteContent} blocks={allBlocks} />
        <div className="desktop-home">
        <PageBuilder blocks={beforeHero} />
        <DesktopIntro hero={heroBlock} settings={settings} />
        <PageBuilder blocks={afterHero} />
        <section className="section" style={{background:'#eff5f1'}}><div className="container"><h2 className="section-title">Servicios de enfermería a domicilio en Zaragoza</h2><ul style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:'1rem',listStyle:'none',padding:0}}>{services.map(s => <li key={s.slug}><Link href={'/'+s.slug} style={{display:'block',padding:'1rem',background:'white',borderRadius:12,color:'#354b40'}}>{s.title}</Link></li>)}</ul></div></section>
        <MapSection {...(siteContent?.homePage?.mapSection || {})} />
        </div>
      </>
    );
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBuilder blocks={allBlocks} />
      <FeaturesBand items={siteContent?.homePage?.featuresBand} />
      <section className="section" style={{background:'#eff5f1'}}><div className="container"><h2 className="section-title">Servicios de enfermería a domicilio en Zaragoza</h2><ul style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:'1rem',listStyle:'none',padding:0}}>{services.map(s => <li key={s.slug}><Link href={'/'+s.slug} style={{display:'block',padding:'1rem',background:'white',borderRadius:12,color:'#354b40'}}>{s.title}</Link></li>)}</ul></div></section>
        <MapSection {...(siteContent?.homePage?.mapSection || {})} />
    </>
  );
}
