"use client";
import { motion } from 'framer-motion';

export default function DesktopTrustMarquee() {
  return (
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
  );
}
