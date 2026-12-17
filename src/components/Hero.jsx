"use client";
import { motion } from 'framer-motion';
import { urlFor } from '../sanity/image';

export default function Hero({ heading, body, backgroundImage, bgImage }) {

  const titleText = heading || "Enfermera a domicilio en Zaragoza";
  const bodyParagraphs = ["Cuidados profesionales de enfermería sin salir de casa.", "Curas, inyecciones, extracciones de sangre, cuidados de ostomías y seguimiento postoperatorio en tu domicilio."];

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
            <div className="hero-body">
              {bodyParagraphs.map((para, i) => (
                <p key={i} className={i === 1 ? 'hide-mobile' : undefined}>{para}</p>
              ))}
            </div>

            <a className="hero-reviews-link" href="https://share.google/jfi2BZwBHaDbi7EFt" target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',gap:'0.5rem',fontSize:'1rem',fontWeight:600,color:'inherit',textDecoration:'none',marginTop:'0.5rem'}}>Ver opiniones de nuestros pacientes en Google <span aria-hidden="true">↗</span></a>

            <div className="hide-mobile" style={{marginTop:'0.75rem'}}><a href="/enfermera-a-domicilio-zaragoza" style={{color:'inherit',fontWeight:600,textDecoration:'underline'}}>Más información sobre nuestros cuidados de enfermería →</a></div>

            {/* Contact */}
            <div className="hero-contact hide-mobile">
              <p className="hero-help">¿Necesitas ayuda?</p>
              <p><span className="hero-contact-label">Teléfono:</span> <a href="tel:+34747009388">+34 747 009 388</a></p>
              <p><span className="hero-contact-label">email:</span> <a href="mailto:info@enfermeraentucasa.es">info@enfermeraentucasa.es</a></p>
            </div>

            {/* Buttons */}
            <div className="hero-actions" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.75rem' }}>
              <motion.a
                href="https://wa.me/34747009388"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn hero-btn-primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Enviar Whatsapp
              </motion.a>
              <motion.a
                className="hero-btn hero-btn-secondary hide-mobile"
                href="mailto:info@enfermeraentucasa.es"
                style={{ textDecoration: 'none' }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Enviar email
              </motion.a>
              <a className="hero-btn hero-btn-secondary hide-desktop" href="tel:+34747009388">Llamar</a>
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
                { text: 'Enfermeras colegiadas', icon: 'icon-qualified-nurses.svg' },
                { text: 'En tu domicilio, con cita previa', icon: 'icon-emotional-support.svg' },
                { text: 'Seguridad del paciente', icon: 'icon-patient-safety.svg' },
                { text: 'Asistencia personal', icon: 'icon-personal-care.svg' }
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
