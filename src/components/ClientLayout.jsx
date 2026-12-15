"use client";
import {useEffect,useState} from 'react';
import {Analytics} from '@vercel/analytics/next';
import {track} from '@vercel/analytics';
import Header from './Header';
import Footer from './Footer';
const key='ead-privacy-v1';
export default function ClientLayout({children,settings}){
 const [choice,setChoice]=useState(null);
 const [open,setOpen]=useState(false);
 useEffect(()=>{try{const v=JSON.parse(localStorage.getItem(key)||'null');if(v&&v.until>Date.now()&&['yes','no'].includes(v.choice)){setChoice(v.choice);return;}}catch{}setOpen(true);},[]);
 function save(v){try{localStorage.setItem(key,JSON.stringify({choice:v,until:Date.now()+180*86400000}));}catch{}setChoice(v);setOpen(false);}
 useEffect(()=>{if(choice!=='yes')return;const handler=e=>{const href=e.target?.closest?.('a[href]')?.getAttribute('href')||'';if(href.startsWith('tel:'))track('contact_phone');else if(href.startsWith('https://wa.me/')||href.startsWith('https://api.whatsapp.com/'))track('contact_whatsapp');};document.addEventListener('click',handler);return()=>document.removeEventListener('click',handler);},[choice]);
 const btn={padding:'12px 18px',border:'1px solid #354b40',borderRadius:8,background:'#fff',color:'#354b40',cursor:'pointer',fontWeight:600};
 return <div style={{minHeight:'100vh',display:'flex',flexDirection:'column'}}><Header settings={settings}/><main style={{flex:1}}>{children}</main><Footer settings={settings}/><nav aria-label="Información legal" style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:16,padding:'20px',background:'#eff5f1'}}><a href="/aviso-legal">Aviso legal</a><a href="/politica-de-privacidad">Privacidad</a><a href="/politica-de-cookies">Cookies</a><button style={btn} onClick={()=>setOpen(true)}>Preferencias de privacidad</button></nav>{choice==='yes'&&<Analytics beforeSend={event=>({...event,url:new URL(event.url,'https://enfermeraentucasa.es').origin})}/>}
 {open&&<section aria-label="Preferencias de privacidad" style={{position:'fixed',bottom:0,left:0,right:0,zIndex:99999,background:'#eff5f1',padding:'20px',boxShadow:'0 -3px 20px #0002',color:'#354b40'}}><strong>Tu privacidad</strong><p>Utilizamos almacenamiento necesario para recordar tu elección. Con tu permiso medimos visitas y clics de contacto mediante Vercel Analytics. <a href="/politica-de-cookies">Más información</a>.</p><div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:12}}><button style={btn} onClick={()=>save('yes')}>Aceptar analítica</button><button style={btn} onClick={()=>save('no')}>Rechazar analítica</button></div></section>}</div>;
}
