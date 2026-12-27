"use client";
import { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import AnimatedButton from './AnimatedButton';
import { urlFor } from '../sanity/image';

const mobileAnchors = {
  '#services': 'mobile-services',
  '#rates': 'mobile-rates',
  '#quienes-somos': 'mobile-quienes-somos',
  '#faq': 'mobile-faq',
};

export default function Header({ settings }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const isMobile = () => window.matchMedia('(max-width: 768px)').matches;
    let frame = 0;
    const scrollToSection = () => {
      if (!isMobile() || window.location.pathname !== '/') return;
      const hash = window.location.hash;
      const id = mobileAnchors[hash] || Object.values(mobileAnchors).find(value => '#' + value === hash);
      if (!id) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' });
      });
    };
    const handleClick = (event) => {
      if (!isMobile() || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== '/' || !mobileAnchors[url.hash]) return;
      event.preventDefault();
      setMobileMenuOpen(false);
      if (window.location.pathname === '/' && window.location.search === url.search) {
        if (window.location.hash !== url.hash) window.history.pushState(null, '', url.pathname + url.search + url.hash);
        scrollToSection();
      } else {
        router.push(url.pathname + url.search + url.hash, { scroll: false });
      }
    };
    document.addEventListener('click', handleClick, true);
    window.addEventListener('hashchange', scrollToSection);
    window.addEventListener('popstate', scrollToSection);
    scrollToSection();
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('hashchange', scrollToSection);
      window.removeEventListener('popstate', scrollToSection);
    };
  }, [pathname, router]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = settings?.navLinks || [
    { name: 'Servicios', path: '/#services' },
    { name: 'Tarifas', path: '/#rates' },
    { name: 'Quienes somos', path: '/#quienes-somos' },
    { name: 'Contactar ahora', path: '/contact' },
    { name: 'Blog', path: '/blog' }
  ];

  return (
    <header 
      className="app-header"
      style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: scrolled ? '1rem 0' : '1.5rem 0',
      background: 'var(--primary)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid rgba(255,255,255,0.1)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    }}>
      <div className="container header-grid">
        {/* Logo (Left) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: 'spring' }}
          whileHover={{ scale: 1.05, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start'
          }}
        >
          <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <img 
              src="/assets/logo-header.webp"
              width={84}
              height={84}
              alt={settings?.title || "Nursing Care Logo"} 
              style={{ 
                height: scrolled ? '68px' : '84px', 
                width: scrolled ? '68px' : '84px', 
                objectFit: 'cover',
                borderRadius: '50%',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.15)',
                border: '2px solid white',
                transition: 'all 0.3s ease'
              }} 
            />
            <span className="mobile-header-title">{settings?.title || "Enfermera en tu casa"}</span>
          </Link>
        </motion.div>

        {/* Desktop Nav (Center) */}
        <nav style={{ display: 'flex', gap: '2.5rem', justifyContent: 'center', flexGrow: 1 }} className="desktop-nav hide-mobile">
          {navLinks.map((item, idx) => (
            <motion.div
              key={item.name} 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx, duration: 0.5 }}
            >
              <Link
                href={item.path}
                style={{
                  position: 'relative',
                  color: 'white',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  padding: '0.5rem 0',
                  transition: 'all 0.3s ease',
                  whiteSpace: 'nowrap'
                }}
                className="nav-link"
              >
                {item.name}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* CTA Button (Right) */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }} className="desktop-nav hide-mobile">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <a 
              href={settings?.whatsappLink || "https://api.whatsapp.com/send?phone=34747009388"}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-header-cta" 
              style={{ 
                display: 'inline-block',
                padding: '0.85rem 2rem', 
                fontSize: '1.05rem', 
                border: 'none',
                background: 'white',
                color: 'var(--primary)',
                fontWeight: '600',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                textDecoration: 'none',
                borderRadius: '999px',
                textAlign: 'center'
              }}
            >
              Realizar una consulta
            </a>
          </motion.div>
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="hide-desktop"
          ref={menuButtonRef}
          type="button"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileMenuOpen(open => !open)}
          style={{
            background: 'none', 
            border: 'none', 
            color: 'white', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            padding: '0.5rem'
          }}
        >
          {mobileMenuOpen ? (
            <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="36" height="36" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              overflow: 'hidden',
              backgroundColor: 'var(--primary)',
              borderBottom: '1px solid rgba(255,255,255,0.1)'
            }}
            className="mobile-nav-toggle"
            id="mobile-navigation"
          >
            <nav aria-label="Menú principal" style={{ display: 'flex', flexDirection: 'column', padding: '1.5rem', gap: '1rem', alignItems: 'center' }}>
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    fontWeight: 600,
                    fontSize: '1.25rem',
                    padding: '0.5rem'
                  }}
                >
                  {item.name}
                </Link>
              ))}
              <div style={{ width: '100%', height: '1px', backgroundColor: 'rgba(255,255,255,0.15)', margin: '0.5rem 0' }}></div>
              <a 
                href={settings?.whatsappLink || "https://api.whatsapp.com/send?phone=34747009388"}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-header-cta" 
                onClick={() => setMobileMenuOpen(false)}
                style={{ 
                  display: 'block',
                  width: '100%', 
                  padding: '1rem', 
                  textAlign: 'center',
                  background: 'white',
                  color: 'var(--primary)',
                  fontWeight: '600',
                  border: 'none',
                  textDecoration: 'none',
                  borderRadius: '999px'
                }}
              >
                Realizar una consulta
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-link::after {
          content: '';
          position: absolute;
          width: 100%;
          transform: scaleX(0);
          height: 2px;
          bottom: 0;
          left: 0;
          background-color: white;
          transform-origin: bottom right;
          transition: transform 0.3s ease-out;
        }
        .nav-link:hover::after {
          transform: scaleX(1);
          transform-origin: bottom left;
        }
        .nav-link:hover {
          color: white !important;
          opacity: 0.85;
        }
      `}</style>
    </header>
  );
}
