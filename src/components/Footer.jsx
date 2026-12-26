"use client";
import { MapPin, Mail, Phone, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function Footer({ settings }) {
  const email = settings?.email || "info@enfermeraentucasa.es";
  const location = settings?.location || "Zaragoza";
  const mapsUrl = "https://share.google/jfi2BZwBHaDbi7EFt";
  const coverageUrl = settings?.whatsappLink || "https://wa.me/34747009388";
  const phone = settings?.phoneNumber || "+34 747 009 388";
  const phoneClean = phone.replace(/\s+/g, '');

  return (
    <footer style={{ backgroundColor: '#f9fafa', color: '#4a5f62', paddingTop: '5rem', paddingBottom: '0', borderTop: '1px solid #eaeaea' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem'
        }}>

          {/* Contact Info */}
          <div>
            <h4 style={{ fontSize: '1.9rem', fontWeight: 700, marginBottom: '1.75rem', color: '#2c3e40' }}>Información de Contacto</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              <a 
                href={coverageUrl}
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', textDecoration: 'none', cursor: 'pointer', transition: 'opacity 0.2s' }}
                onMouseOver={e => e.currentTarget.style.opacity = 0.75}
                onMouseOut={e => e.currentTarget.style.opacity = 1}
              >
                <MapPin size={38} color="var(--primary)" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 600, color: '#2c3e40', fontSize: '1.5rem' }}>Zona de atención</div>
                  <div style={{ fontSize: '1.25rem', color: '#4a5f62', marginTop: '2px' }}>{location}</div>
                </div>
              </a>
              <a 
                href={`mailto:${email}`} 
                style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', textDecoration: 'none', cursor: 'pointer', transition: 'opacity 0.2s' }}
                onMouseOver={e => e.currentTarget.style.opacity = 0.75}
                onMouseOut={e => e.currentTarget.style.opacity = 1}
              >
                <Mail size={38} color="var(--primary)" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 600, color: '#2c3e40', fontSize: '1.5rem' }}>Envíanos un Email</div>
                  <div style={{ fontSize: '1.25rem', color: '#4a5f62', marginTop: '2px' }}>{email}</div>
                </div>
              </a>
              <a 
                href={`tel:${phoneClean}`} 
                style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', textDecoration: 'none', cursor: 'pointer', transition: 'opacity 0.2s' }}
                onMouseOver={e => e.currentTarget.style.opacity = 0.75}
                onMouseOut={e => e.currentTarget.style.opacity = 1}
              >
                <Phone size={38} color="var(--primary)" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 600, color: '#2c3e40', fontSize: '1.5rem' }}>Llámanos</div>
                  <div style={{ fontSize: '1.25rem', color: '#4a5f62', marginTop: '2px' }}>{phone}</div>
                </div>
              </a>
            </div>
          </div>
          
          {/* Action Area */}
          <div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', color: '#2c3e40' }}>Ponte en Contacto</h4>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>¿Tienes alguna pregunta? Estamos listos para ayudarte con tus necesidades de salud.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a href={settings?.whatsappLink || "https://api.whatsapp.com/send?phone=34747009388"} style={{
                backgroundColor: 'var(--primary)',
                color: 'white',
                padding: '0.8rem 1.5rem',
                borderRadius: '8px',
                textAlign: 'center',
                textDecoration: 'none',
                fontWeight: 600,
                transition: 'background-color 0.2s',
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#628385'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'var(--primary)'}
              >
                Mensaje por WhatsApp
              </a>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" style={{
                backgroundColor: 'transparent',
                border: '1px solid var(--primary)',
                color: 'var(--primary)',
                padding: '0.8rem 1.5rem',
                borderRadius: '8px',
                textAlign: 'center',
                textDecoration: 'none',
                fontWeight: 600,
                transition: 'all 0.2s',
              }}
              onMouseOver={(e) => { e.target.style.backgroundColor = 'var(--primary)'; e.target.style.color = 'white'; }}
              onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--primary)'; }}
              >
                Ver ficha y reseñas en Google
              </a>
            </div>
          </div>

        </div>
      </div>
      
      {/* Bottom Bar */}
      <div style={{ backgroundColor: '#2c3e40', color: '#a0b1b3', padding: '1.5rem 0' }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontSize: '0.95rem' }}>
            <p style={{ margin: 0 }}>© {new Date().getFullYear()} {settings?.title || "Enfermera en tu Casa"}. Todos los derechos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
