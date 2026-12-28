'use client';

import Link from 'next/link';
import { Sparkles, Film, Users, Layers3, Clapperboard, FolderOpen, ArrowUpRight, WandSparkles, Scissors, Cloud, CreditCard } from 'lucide-react';

const tools = [
  { title: 'Studio vidéo Monthree', detail: 'Créer à partir d’un texte ou d’une image', href: '/creator', icon: WandSparkles },
  { title: 'Génération vidéo IA', detail: 'Lancer une génération avec le moteur actuel', href: '/render', icon: Film },
  { title: 'Storyboard', detail: 'Construire les scènes de votre histoire', href: '/storyboard', icon: Clapperboard },
  { title: 'Personnages', detail: 'Créer et garder vos personnages cohérents', href: '/characters', icon: Users },
  { title: 'Scènes & décors', detail: 'Définir les lieux et l’ambiance', href: '/scenes', icon: Layers3 },
  { title: 'Montage MP4', detail: 'Assembler et exporter vos clips', href: '/mp4-studio', icon: Scissors },
  { title: 'Mes projets', detail: 'Reprendre vos créations en cours', href: '/projects', icon: FolderOpen },
  { title: 'Sauvegarde cloud', detail: 'Gérer votre espace et vos sauvegardes', href: '/account', icon: Cloud },
];
const projects = [
  { title: 'Le Destin d’une Famille Fraise', kind: 'Série CGI 3D', scenes: '20 scènes', tone: 'berry', mark: '🍓' },
  { title: 'La cité du futur', kind: 'Concept 3D', scenes: '6 scènes', tone: 'blue', mark: '🌆' },
  { title: 'Mini aventure animée', kind: 'Animation 2D', scenes: '4 scènes', tone: 'gold', mark: '✨' },
];

export default function Home() {
  return <main className="home-shell">
    <header className="home-top">
      <Link href="/" className="home-brand"><span className="brand-symbol"><Sparkles size={25}/></span><span><strong>monthree</strong><small>ANIMATEUR IA</small></span></Link>
      <Link href="/account" className="home-profile">Mon espace <ArrowUpRight size={17}/></Link>
    </header>
    <section className="home-hero">
      <div className="hero-copy">
        <span className="hero-kicker"><Sparkles size={15}/> STUDIO DE CRÉATION IA</span>
        <h1>Donnez vie à<br/><em>vos histoires.</em></h1>
        <p>Créez des personnages, imaginez vos scènes et générez des vidéos. Tout votre workflow d’animation réuni dans un studio.</p>
        <div className="hero-actions">
          <Link href="/creator" className="hero-primary"><WandSparkles size={18}/> Ouvrir le studio vidéo <ArrowUpRight size={17}/></Link>
          <Link href="/projects" className="hero-secondary">Ouvrir mes projets</Link>
        </div>
        <div className="hero-trust"><span/> Création · Animation · Montage</div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/>
        <div className="art-glow"/><div className="art-core"><Sparkles size={52}/></div>
        <span className="art-caption">IDEA <b>→</b> MOTION</span>
      </div>
    </section>
    <section className="home-section studio-section">
      <div className="section-heading"><div><span className="section-eyebrow">VOTRE WORKFLOW</span><h2>Un studio. Chaque étape.</h2><p>Accédez directement à l’outil dont vous avez besoin.</p></div><Link href="/projects" className="section-all">Tout mon espace <ArrowUpRight size={16}/></Link></div>
      <div className="studio-grid">{tools.map((tool) => { const Icon = tool.icon; return <Link href={tool.href} key={tool.title} className="studio-tile"><span className="tile-icon"><Icon size={19}/></span><span className="tile-copy"><strong>{tool.title}</strong><small>{tool.detail}</small></span><ArrowUpRight className="tile-arrow" size={16}/></Link>})}</div>
    </section>
    <section className="home-section projects-section">
      <div className="section-heading"><div><span className="section-eyebrow">INSPIRATION</span><h2>Vos histoires commencent ici.</h2><p>Des idées de projets à explorer dans votre espace.</p></div><Link href="/projects" className="section-all">Mes projets <ArrowUpRight size={16}/></Link></div>
      <div className="home-project-grid">{projects.map((p) => <Link href="/projects" key={p.title} className="home-project-card"><div className={'project-art art-'+p.tone}><span>{p.mark}</span><small>MONTHREE / STUDIO</small></div><div className="project-meta"><div><strong>{p.title}</strong><small>{p.kind} · {p.scenes}</small></div><ArrowUpRight size={17}/></div></Link>)}</div>
    </section>
    <footer className="home-footer"><span>monthree <b>AI ANIMATOR</b></span><span>Imaginez. Animez. Assemblez.</span><Link href="/plans"><CreditCard size={15}/> Offres & abonnements</Link></footer>
  </main>;
}
