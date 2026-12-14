"use client";
import { motion } from 'framer-motion';
import { urlFor } from '../sanity/image';

export default function Hero({ heading, body, backgroundImage, bgImage }) {

  const titleText = heading || "Enfermera a domicilio en Zaragoza";
  const bodyParagraphs = body 
    ? body.split('\n').filter(p => p.trim() !== '')
    : [
        "Atención sanitaria profesional en tu hogar.",
        "- Sin esperas ni desplazamientos.",
        "- Sin salas de espera y sin estrés; solo cuidados profesionales, personalizados y de calidad en tu hogar."
      ];
  
  let bgImg = "/assets/hero_bg.webp";
  if (bgImage) {
    bgImg = bgImage.startsWith('/') || bgImage.startsWith('http') ? bgImage : `/assets/${bgImage}`;
  } else if (backgroundImage) {
    try {
      bgImg = typeof backgroundImage === 'string' ? backgroundImage : urlFor(backgroundImage).url();
    } catch {
      bgImg = "/assets/hero_bg.webp";
    }
  }

  return (
    <section className="hero-wrapper">
      <div className="hero-card">
        {/* Background Image */}
        <div className="hero-video-container">
          <img
            src={bgImg}
            alt="Enfermera a domicilio"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
          />
          <div className="hero-overlay" />
        </div>

        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ maxWidth: '900px' }}
          >
            {/* Heading */}
            <h1 className="hero-heading">{titleText}</h1>

            {/* Body text */}
            <div className="hero-body hide-mobile">
              {bodyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="hero-mobile-summary show-mobile">
              <p>Cuidados profesionales de enfermería sin salir de casa.</p>
              <p>Curas, inyecciones, analíticas, ostomías y cuidados postoperatorios.</p>
              <p className="hero-mobile-trust">✓ Enfermeras colegiadas<br />✓ Disponibilidad de lunes a domingo</p>
            </div>
            {/* Contact */}
            <div className="hero-contact hide-mobile">
              <p className="hero-help">Cuéntanos qué servicio necesitas y en qué zona de Zaragoza. Te informaremos de la disponibilidad y el precio antes de reservar.</p>
              <p><span className="hero-contact-label">Teléfono:</span> <a href="tel:+34747009388">+34 747 009 388</a></p>
              <p><span className="hero-contact-label">email:</span> <a href="mailto:info@enfermeraentucasa.es">info@enfermeraentucasa.es</a></p>
            </div>

            {/* Buttons */}
            <div className="hero-actions" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.25rem' }}>
              <motion.a
                href="https://wa.me/34747009388?text=Hola%2C%20quisiera%20consultar%20disponibilidad%20para%20una%20visita%20de%20enfermer%C3%ADa%20a%20domicilio."
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn hero-btn-primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="hide-mobile">Consultar disponibilidad por WhatsApp</span><span className="show-mobile">Consultar por WhatsApp</span>
              </motion.a>
              <motion.a
                className="hero-btn hero-btn-secondary"
                href="tel:+34747009388"
                style={{ textDecoration: 'none' }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Llamar al 747 009 388
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Floating Marquee Cutout */}
        <div className="hero-marquee-cutout">

          <div style={{ overflow: 'hidden', width: '100%' }}>
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 40,
                  ease: "linear",
                },
              }}
              style={{ display: 'flex', width: 'max-content' }}
            >
              {[...Array(4)].flatMap(() => [
                { text: 'Asistencia personal', icon: 'icon-personal-care.svg' },
                { text: 'Apoyo emocional', icon: 'icon-emotional-support.svg' },
                { text: 'Enfermeras cualificadas', icon: 'icon-qualified-nurses.svg' },
                { text: 'Seguridad del paciente', icon: 'icon-patient-safety.svg' }
              ]).map((feature, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--primary)',
                    fontWeight: '600',
                    fontSize: '0.95rem',
                    whiteSpace: 'nowrap',
                    marginRight: '2rem'
                  }}
                >
                  <img src={`/assets/${feature.icon}`} alt={feature.text} style={{ width: '20px', height: '20px' }} />
                  <span>{feature.text}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
