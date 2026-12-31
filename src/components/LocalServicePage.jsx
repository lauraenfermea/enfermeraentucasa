import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '../lib/local-services';
import { absoluteUrl, BUSINESS_NAME, jsonLdString, serviceStructuredData } from '../lib/site-seo';
import fs from 'fs';
import path from 'path';
import WebsiteLayout from '../app/(website)/layout';

const visitGuideTitle = 'Cómo pedir una visita de enfermería a domicilio en Zaragoza';

const seoByService = {
  "enfermera-a-domicilio-zaragoza": {
    title: visitGuideTitle,
    description: '¿Necesitas una enfermera privada en Zaragoza? Consulta cómo pedir cita a domicilio, qué datos facilitar y cómo confirmar el presupuesto antes de la visita.'
  },
  "analiticas-a-domicilio-zaragoza": {
    "title": "Analíticas y extracciones de sangre a domicilio en Zaragoza",
    "description": "Enfermeras colegiadas realizan extracciones de sangre a domicilio en Zaragoza y recogen las muestras según los requisitos de tu laboratorio. Pide cita."
  },
  "inyecciones-a-domicilio-zaragoza": {
    "title": "Inyecciones a domicilio en Zaragoza | Enfermeras colegiadas",
    "description": "Enfermeras colegiadas administran inyecciones intramusculares, subcutáneas e intravenosas a domicilio en Zaragoza, con prescripción médica. Pide cita."
  },
  'curas-a-domicilio-zaragoza': {
    title: 'Curas a domicilio en Zaragoza | Heridas y úlceras',
    description: 'Enfermeras colegiadas en Zaragoza para curas a domicilio de heridas quirúrgicas y úlceras por presión. Consulta tarifas y pide cita por teléfono o WhatsApp.'
  },
  'heparina-a-domicilio-zaragoza': {
    title: 'Administración de heparina a domicilio en Zaragoza',
    description: 'Administración subcutánea de heparina según prescripción médica en tu domicilio en Zaragoza. Consulta disponibilidad y condiciones de las visitas.'
  },
  'cuidados-postoperatorios-zaragoza': {
    title: 'Cuidados postoperatorios a domicilio en Zaragoza',
    description: 'Cuidados de enfermería tras una operación en Zaragoza: curas, retirada de puntos o grapas cuando esté indicada y seguimiento según el alta.'
  },
  'ostomias-a-domicilio-zaragoza': {
    title: 'Cuidados de ostomías a domicilio en Zaragoza',
    description: 'Cuidados del estoma y la piel periestomal, cambio de dispositivos y educación para el autocuidado en tu domicilio en Zaragoza, con cita previa.'
  },
  'pastilleros-a-domicilio-zaragoza': {
    title: 'Preparación de pastilleros a domicilio en Zaragoza',
    description: 'Organización semanal de la medicación en pastilleros a domicilio en Zaragoza, conforme a la prescripción vigente. Consulta disponibilidad.'
  },
  'cuidadoras-a-domicilio-zaragoza': {
    title: 'Cuidadoras a domicilio y acompañamiento hospitalario en Zaragoza',
    description: 'Acompañamiento y asistencia personal no sanitaria a domicilio o durante ingresos hospitalarios en Zaragoza. Consulta disponibilidad.'
  }
};

export async function serviceMetadata({params}) {
  const {service} = await params;
  const item = services.find(s => s.slug === service);
  if (!item) return {};
  const seo = seoByService[item.slug];
  const title = seo?.title ?? (item.title + ' | Enfermera en tu casa');
  const description = seo?.description ?? (item.description + ' Consulta disponibilidad en Enfermera en tu casa.');
  const url = absoluteUrl('/' + item.slug);
  return {title, description, alternates: {canonical: url}, openGraph:{title,description,url,siteName:BUSINESS_NAME,locale:'es_ES',type:'website',images:[absoluteUrl('/assets/hero_bg.webp')]}, robots: {index: true, follow: true}};
}
export default async function ServicePage({params}) {
  const {service} = await params;
  const item = services.find(s => s.slug === service);
  if (!item) notFound();
  const metadata = await serviceMetadata({params: {service}});
  const jsonLd = serviceStructuredData(item, metadata);
  jsonLd.breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: isVisitGuide ? visitGuideTitle : item.title, item: jsonLd.url },
    ],
  };
  const data = JSON.parse(fs.readFileSync(path.join(process.cwd(),'data','site-content.json'),'utf8'));
  const rates = data.rates || [];
  const basic = rates.find(r=>r.id==='basico')?.price || 'Consultar';
  const specialist = rates.find(r=>r.id==='especializado')?.price || 'Consultar';
  const prices = {'curas-a-domicilio-zaragoza': 'Curas sencillas: '+basic+'. Curas complejas: '+specialist+'.','analiticas-a-domicilio-zaragoza':rates.find(r=>r.id==='analiticas')?.price || 'Precio a consultar','pastilleros-a-domicilio-zaragoza':'Precio a consultar','ostomias-a-domicilio-zaragoza':data.services?.find(s=>s.id==='sondas')?.price || 'Precio a consultar'};
  const price = service === 'cuidadoras-a-domicilio-zaragoza' ? item.price : prices[service] || basic;
  const isCaregiver = service === 'cuidadoras-a-domicilio-zaragoza';
  const isWound = service === 'curas-a-domicilio-zaragoza';
  const isOstomy = service === 'ostomias-a-domicilio-zaragoza';
  const isVisitGuide = service === 'enfermera-a-domicilio-zaragoza';
  const wa = (data.settings?.whatsapp || 'https://wa.me/34747009388')+'?text='+encodeURIComponent('Hola, quisiera información sobre '+item.title.toLowerCase()+'.');
  const phone = data.settings?.phone || '+34 747 009 388';
  const imageIds = ['curas','curas','inyectables','analiticas','curas','sondas','inyectables',null];
  const image = data.services?.find(s=>s.id===(isCaregiver ? 'cuidadoras' : imageIds[services.indexOf(item)]))?.image;
  const card = {background:'var(--white)',borderRadius:24,padding:'clamp(1.25rem,4vw,2.5rem)',boxShadow:'0 10px 30px rgba(0,0,0,.04)'};
  const action = {minHeight:48,textAlign:'center',background:'#4A5F62',color:'white'};
  const guideLinks = {
    'enfermera-a-domicilio-zaragoza': ['/blog/elegir-enfermera-particular-zaragoza', 'Cómo elegir una enfermera particular en Zaragoza'],
    'heparina-a-domicilio-zaragoza': ['/blog/cuidados-en-casa-despues-alta-hospitalaria', 'Cómo organizar los cuidados en casa tras el alta'],
    'inyecciones-a-domicilio-zaragoza': ['/blog/elegir-enfermera-particular-zaragoza', 'Qué comprobar antes de contratar una enfermera particular'],
    'curas-a-domicilio-zaragoza': ['/blog/cuidados-en-casa-despues-alta-hospitalaria', 'Cuidados en casa después de un alta hospitalaria'],
    'cuidados-postoperatorios-zaragoza': ['/blog/cuidados-en-casa-despues-alta-hospitalaria', 'Cuidados en casa después de un alta hospitalaria'],
    'analiticas-a-domicilio-zaragoza': ['/blog/preparar-extraccion-sangre-en-casa', 'Cómo preparar una extracción de sangre en casa'],
  };
  const guide = guideLinks[service];
  return <WebsiteLayout><div style={{background:'var(--bg-color)',fontFamily:'var(--font-sans)',color:'var(--text-main)'}}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
    <section className="section" style={{background:'var(--secondary)'}}>
      <div className="container">
        <nav aria-label="Ruta de navegación" style={{marginBottom:'1.5rem'}}><Link href="/" style={{color:'var(--text-main)'}}>Inicio</Link> / <Link href="/#services" style={{color:'var(--text-main)'}}>Servicios</Link></nav>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,340px),1fr))',gap:'2rem',alignItems:'center'}}>
          {(isWound || isCaregiver) && image && <img src={image} alt={item.title} style={{width:'100%',maxHeight:340,objectFit:'cover',borderRadius:24}} />}
          <div><h1 style={{fontSize:'clamp(2rem,4.5vw,3.2rem)',marginBottom:'1rem'}}>{isVisitGuide ? visitGuideTitle : item.title}</h1>
          {!isWound && <p style={{fontSize:'1.15rem',marginBottom:'1rem'}}>{item.description}</p>}
          {!isWound && !isCaregiver && <p style={{marginBottom:'1.5rem'}}>{service === 'inyecciones-a-domicilio-zaragoza' ? 'Enfermeras tituladas y colegiadas. Zaragoza. Amplia disponibilidad, previa cita.' : 'Enfermeras tituladas y colegiadas. Zaragoza centro urbano. Lunes a domingo, de 08:00 a 22:00, previa cita.'}</p>}
          <div style={{display:'flex',flexWrap:'wrap',gap:12}}><a className="btn" style={action} href={wa}>Solicitar cita por WhatsApp</a><a className="btn" style={{background:'white',color:'var(--text-main)',minHeight:48}} href={'tel:'+phone.replace(/\s/g,'')}>Llamar</a></div></div>
          {!isWound && !isCaregiver && image && <img src={image} alt="" style={{width:'100%',maxHeight:340,objectFit:'cover',borderRadius:24}} />}
        </div>
      </div>
    </section>
    {(isWound || isCaregiver) && <section style={{background:'#eff5f1',padding:'1.25rem 0'}}><div className="container" style={{display:'flex',flexWrap:'wrap',justifyContent:'space-between',gap:'1rem',fontWeight:600}}>{isCaregiver ? <><span>Atención personalizada</span><span>Flexibilidad horaria</span><span>Acompañamiento</span><span>Apoyo a las familias</span></> : <><span>Enfermeras colegiadas</span><span>Atención personalizada</span><span>Seguridad del paciente</span><span>Con cita previa</span></>}</div></section>}
    <section className="section"><div className="container" style={{maxWidth:1000,display:'grid',gap:'1.5rem'}}>
      {isCaregiver ? <div style={card}><h2>¿En qué consiste?</h2><p style={{marginTop:12}}>Ofrecemos servicios de acompañamiento y asistencia personal para personas que necesitan apoyo en su día a día, tanto en su domicilio como durante un ingreso hospitalario.</p><h2 style={{marginTop:24}}>¿Cómo podemos ayudarte?</h2><h3 style={{marginTop:16}}>Cuidadoras a domicilio</h3><p>Apoyo en las actividades cotidianas, higiene personal, movilidad, alimentación y acompañamiento, favoreciendo el bienestar y la autonomía de la persona.</p><h3 style={{marginTop:16}}>Acompañamiento hospitalario</h3><p>Compañía y apoyo durante el ingreso hospitalario, facilitando el descanso de los familiares.</p></div> : isWound ? <div style={card}><h2>¿En qué consiste?</h2><p style={{marginTop:12}}>Realizamos la valoración y cura de heridas, úlceras por presión, heridas quirúrgicas y heridas crónicas. Controlamos su evolución, adaptamos el tratamiento y realizamos un seguimiento clínico individualizado según las necesidades de cada paciente.</p><h3 style={{marginTop:24}}>Antes de la visita</h3><p style={{marginTop:12}}>Trabajamos en Zaragoza, con cita previa. Al contactar, indica el barrio y si la cura forma parte de un seguimiento tras el alta. Ten a mano el informe de alta o las indicaciones de curas y los apósitos que te hayan pautado.</p></div> : <div style={card}><h2>¿A quién va dirigido?</h2><p style={{marginTop:12}}>{item.who}</p><h2 style={{marginTop:24}}>¿Qué incluye el servicio?</h2><p style={{marginTop:12}}>{item.care}</p>{isOstomy && <><h3 style={{marginTop:24}}>Antes de la visita de ostomías</h3><p style={{marginTop:12}}>Atendemos en Zaragoza, con cita previa. Al pedir una visita, cuéntanos qué apoyo necesitas y en qué barrio estás. Ten a mano las bolsas y los discos que utilizas, si tu sistema los lleva, y las indicaciones de tu equipo de ostomías.</p></>}</div>}
      {isVisitGuide && <section style={card} aria-labelledby="pasos-visita"><h2 id="pasos-visita">Cómo reservar, paso a paso</h2><ol style={{paddingLeft:'1.5rem',marginTop:12}}><li>Escríbenos por WhatsApp o llámanos. Cuéntanos qué cuidado necesitas y en qué barrio de Zaragoza estás.</li><li>Si tienes un informe de alta o una pauta médica, tenlos a mano para la visita.</li><li>Te confirmamos la disponibilidad, el precio y la hora antes de la visita.</li></ol></section>}
      <div style={card}><h2>Precio y disponibilidad</h2>{isCaregiver ? <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,240px),1fr))',gap:16,margin:'16px 0'}}><div style={{background:'#eff5f1',padding:20,borderRadius:16}}><h3>Acompañamiento hospitalario</h3><p style={{marginTop:12}}>Turno diurno</p><h2>12 €/hora</h2><p style={{marginTop:12}}>Turno nocturno</p><h2>13 €/hora</h2></div><div style={{background:'#eff5f1',padding:20,borderRadius:16}}><h3>Cuidadoras a domicilio</h3><p style={{marginTop:12}}>Turno diurno</p><h2>14 €/hora</h2><p style={{marginTop:12}}>Turno nocturno</p><h2>15 €/hora</h2></div></div> : <p style={{fontSize:'1.2rem',fontWeight:600,margin:'12px 0'}}>{price}</p>}<p>{isCaregiver ? "Servicio personalizado, previa consulta de disponibilidad." : "Confirmamos el presupuesto antes de la visita, según la intervención necesaria."}</p><p style={{marginTop:12}}><Link href="/#rates" style={{color:'var(--text-main)'}}>Consultar tarifas y bonos vigentes</Link></p><a className="btn" style={{...action,marginTop:20}} href={wa}>{isCaregiver ? 'Consultar disponibilidad por WhatsApp' : 'Consultar disponibilidad'}</a></div>
      <div style={card}><h2>Preguntas frecuentes</h2><h3 style={{marginTop:20}}>{item.q}</h3><p style={{marginTop:8}}>{item.a}</p>{isWound && <><h3 style={{marginTop:20}}>¿Hacéis curas después de un alta hospitalaria?</h3><p style={{marginTop:8}}>Sí, valoramos heridas tras el alta y hacemos seguimiento según las indicaciones de tu equipo sanitario. Ten a mano el informe y la pauta de curas para la visita.</p></>}{isOstomy && <><h3 style={{marginTop:20}}>¿Qué material necesito para una visita de ostomías?</h3><p style={{marginTop:8}}>Prepara los dispositivos y accesorios que usas habitualmente. Si no sabes qué material tienes o qué falta, coméntanoslo al pedir la cita.</p></>}<h3 style={{marginTop:20}}>¿Atendéis urgencias?</h3><p style={{marginTop:8}}>No somos un servicio de emergencias. Ante una emergencia sanitaria llama al 112.</p></div>
      <div style={card}><h2>Otros servicios de enfermería en Zaragoza</h2><ul style={{listStyle:'none',display:'grid',gap:12,marginTop:20}}>{services.filter(s=>s.slug!==item.slug).map(s=><li key={s.slug}><Link style={{color:'var(--text-main)',display:'block',padding:'8px 0'}} href={'/'+s.slug}>{s.slug === 'enfermera-a-domicilio-zaragoza' ? visitGuideTitle : s.title}</Link></li>)}</ul>{guide && <p style={{marginTop:16}}>Guía relacionada: <Link href={guide[0]} style={{color:'var(--text-main)'}}>{guide[1]}</Link></p>}</div>
    </div></section>
  </div></WebsiteLayout>;
}
