import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '../../lib/local-services';

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({slug}) => ({service: slug}));
}
export async function generateMetadata({params}) {
  const {service} = await params;
  const item = services.find(s => s.slug === service);
  if (!item) return {};
  return {title: item.title, description: item.description + ' Consulta disponibilidad en Enfermera en tu casa.', alternates: {canonical: 'https://enfermeraentucasa.es/' + item.slug}, robots: {index: true, follow: true}};
}
export default async function ServicePage({params}) {
  const {service} = await params;
  const item = services.find(s => s.slug === service);
  if (!item) notFound();
  return <main style={{maxWidth: 850, margin: '0 auto', padding: '48px 24px', lineHeight: 1.7}}>
    <nav aria-label="Ruta de navegación"><Link href="/">Enfermera en tu casa</Link> / Servicios</nav>
    <h1>{item.title}</h1>
    <p>{item.description}</p>
    <p>Enfermeras tituladas y colegiadas. Atención en Zaragoza centro urbano, de lunes a domingo, de 08:00 a 22:00, previa cita y valoración.</p>
    <h2>¿A quién va dirigido?</h2><p>{item.who}</p>
    <h2>¿Qué incluye el servicio?</h2><p>{item.care}</p>
    <h2>Precio y disponibilidad</h2><p>{item.price} Confirmamos el presupuesto antes de la visita.</p>
    <p><a href="https://wa.me/34641635705" style={{display:'inline-block',background:'#176b59',color:'#fff',padding:'12px 20px',borderRadius:8}}>Consultar cita por WhatsApp</a></p>
    <p><a href="tel:+34641635705">Llamar al 641 63 57 05</a></p>
    <h2>Preguntas frecuentes</h2><h3>{item.q}</h3><p>{item.a}</p>
    <h3>¿Atendéis urgencias?</h3><p>No somos un servicio de emergencias. Ante una emergencia sanitaria llama al 112.</p>
    <h2>Otros servicios de enfermería en Zaragoza</h2>
    <ul>{services.filter(s => s.slug !== item.slug).map(s => <li key={s.slug}><Link href={'/' + s.slug}>{s.title}</Link></li>)}</ul>
    <p><Link href="/contact">Contactar con Enfermera en tu casa</Link></p>
  </main>;
}
