"use client";
import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import Header from './Header';
import Footer from './Footer';

export default function ClientLayout({ children, settings }) {
  useEffect(() => {
    const onContact = (event) => {
      const href = event.target?.closest?.('a[href]')?.getAttribute('href') || '';
      if (href.startsWith('tel:')) track('contact_phone');
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) track('contact_whatsapp');
    };
    document.addEventListener('click', onContact);
    return () => document.removeEventListener('click', onContact);
  }, []);
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header settings={settings} />
      
      <main style={{ flex: 1 }}>
        {children}
      </main>

      <Footer settings={settings} />
    </div>
  );
}
