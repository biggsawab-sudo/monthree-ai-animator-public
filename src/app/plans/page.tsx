'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, Check, CreditCard, LoaderCircle } from 'lucide-react';
export default function PlansPage(){
 const [busy,setBusy]=useState('');
 const [message,setMessage]=useState('');
 async function checkout(plan:'creator'|'studio'){
  setBusy(plan);setMessage('');
  try{const r=await fetch('/api/billing/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({plan})});const data=await r.json();if(!r.ok)throw new Error(data.error||'Impossible de démarrer le paiement.');if(data.url)window.location.assign(data.url);else throw new Error('Lien Stripe manquant.');}
  catch(e){setMessage(e instanceof Error?e.message:'Erreur de paiement.');setBusy('');}
 }
 return <main style={wrap}><Link href="/" style={link}><ArrowLeft size={16}/> Retour au studio</Link><h1 style={{fontSize:34,margin:'24px 0 8px'}}>Abonnements Monthree</h1><p style={{color:'#a5a8b5',lineHeight:1.6}}>Choisis ton espace de création. Les abonnements sont gérés par Stripe Checkout et peuvent être annulés depuis le portail client une fois celui-ci configuré.</p>
 <div style={grid}><article style={panel}><h2>Gratuit</h2><p style={price}>0 € <small>/ toujours</small></p><ul>{['Studio et bibliothèque locale','Storyboard et organisation','Assemblage MP4 local','Génération IA limitée selon fournisseur'].map(x=><li key={x}><Check size={15}/>{x}</li>)}</ul><Link href="/mp4-studio" style={secondary}>Utiliser le studio</Link></article>
 <article style={{...panel,borderColor:'#916ce8'}}><p style={{color:'#b9a2ff',fontWeight:700}}>CRÉATEUR</p><h2>Creator</h2><p style={price}>Tarif Stripe <small>/ mois</small></p><ul>{['Génération IA avec crédits du fournisseur','Projets et personnages cloud','File de génération multi-scènes','Accès aux modèles activés'].map(x=><li key={x}><Check size={15}/>{x}</li>)}</ul><button style={primary} onClick={()=>checkout('creator')} disabled={!!busy}>{busy==='creator'?<LoaderCircle size={16}/>:<CreditCard size={16}/>} Souscrire Creator</button></article>
 <article style={panel}><p style={{color:'#b9a2ff',fontWeight:700}}>STUDIO</p><h2>Studio Pro</h2><p style={price}>Tarif Stripe <small>/ mois</small></p><ul>{['Tout Creator','Plafonds de génération personnalisables','Fonctions avancées quand disponibles','Priorité de file côté Monthree (à implémenter)'].map(x=><li key={x}><Check size={15}/>{x}</li>)}</ul><button style={primary} onClick={()=>checkout('studio')} disabled={!!busy}>{busy==='studio'?<LoaderCircle size={16}/>:<CreditCard size={16}/>} Souscrire Studio</button></article></div>
 {message&&<p role="alert" style={{color:'#ff9b9b',marginTop:16}}>{message}</p>}
 <p style={{fontSize:13,color:'#7f8799',lineHeight:1.6,marginTop:24}}>Les boutons de paiement deviennent actifs après configuration des clés Stripe et des Price IDs. Les crédits de génération sont consommés par les API IA et ne sont pas fournis gratuitement par l’abonnement Monthree. L’activation automatique des droits dans le studio nécessite également la configuration cloud.</p></main>;
}
const wrap:React.CSSProperties={maxWidth:1000,margin:'0 auto',padding:'28px 20px 60px',color:'#f2f3f8'};
const grid:React.CSSProperties={display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))',gap:16,marginTop:24};
const panel:React.CSSProperties={background:'#151722',border:'1px solid #2c3040',borderRadius:16,padding:22};
const price:React.CSSProperties={fontSize:26,fontWeight:800,margin:'10px 0 20px'};
const secondary:React.CSSProperties={display:'inline-flex',background:'#292d3a',color:'#fff',padding:'12px 16px',borderRadius:9,textDecoration:'none',marginTop:12};
const primary:React.CSSProperties={display:'inline-flex',alignItems:'center',gap:8,background:'#916ce8',color:'#fff',border:0,borderRadius:9,padding:'12px 16px',fontWeight:700,cursor:'pointer',marginTop:12};
const link:React.CSSProperties={display:'inline-flex',alignItems:'center',gap:8,color:'#b9a2ff',textDecoration:'none'};
