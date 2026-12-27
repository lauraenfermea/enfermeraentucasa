"use client";
import {useEffect} from 'react';
import Header from './Header';
import Footer from './Footer';

export default function ClientLayout({children,settings}){
  useEffect(()=>{
    try { localStorage.removeItem('ead-privacy-v1'); } catch {}
  },[]);

  return <div style={{minHeight:'100vh',display:'flex',flexDirection:'column'}}>
    <Header settings={settings}/>
    <main style={{flex:1}}>{children}</main>
    <Footer settings={settings}/>
    <nav aria-label="Información legal" style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:16,padding:'20px',background:'#eff5f1'}}>
      <a href="/aviso-legal">Aviso legal</a>
      <a href="/politica-de-privacidad">Privacidad</a>
      <a href="/politica-de-cookies">Cookies</a>
    </nav>
  </div>;
}
