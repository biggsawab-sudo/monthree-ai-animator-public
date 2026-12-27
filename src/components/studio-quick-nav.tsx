'use client';

import Link from 'next/link';
import { Clapperboard, Film, PackageCheck, Layers, Scissors, Cloud, CreditCard } from 'lucide-react';
const links = [
  { href: '/storyboard', label: 'Storyboard', icon: Clapperboard },
  { href: '/render', label: 'Génération vidéo', icon: Film },
  { href: '/batch-render', label: 'File multi-plans', icon: Layers },
  { href: '/sequence-editor', label: 'Organiser les clips', icon: Scissors },
  { href: '/mp4-studio', label: 'Assembler MP4', icon: Film },
  { href: '/production-pack', label: 'Pack production', icon: PackageCheck },
  { href: '/account', label: 'Cloud & compte', icon: Cloud },
  { href: '/plans', label: 'Abonnements', icon: CreditCard },
];
export default function StudioQuickNav() { return <nav aria-label="Accès rapide au studio" style={{position:'fixed',right:12,bottom:12,zIndex:50,display:'flex',flexWrap:'wrap',gap:8,justifyContent:'flex-end',maxWidth:'calc(100vw - 24px)'}}>{links.map(({href,label,icon:Icon})=><Link key={href} href={href} style={{display:'inline-flex',alignItems:'center',gap:7,background:'#201b31',color:'#eee8ff',border:'1px solid #65528b',borderRadius:999,padding:'10px 13px',fontSize:12,fontWeight:700,textDecoration:'none',boxShadow:'0 5px 20px #0005'}}><Icon size={15}/>{label}</Link>)}</nav>; }
