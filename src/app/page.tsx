'use client';

import Link from 'next/link';
import { Sparkles, Film, Users, Layers3, Clapperboard, MonitorPlay, ArrowUpRight, WandSparkles, FolderOpen, ChevronRight } from 'lucide-react';

const tools = [
  { title: 'Génération IA', detail: 'Crée une vidéo à partir de ton idée ou d’une image.', href: '/render', icon: WandSparkles, featured: true },
  { title: 'Storyboard', detail: 'Organise ton histoire en scènes cohérentes.', href: '/storyboard', icon: Clapperboard },
  { title: 'Personnages', detail: 'Construis et garde tes personnages de référence.', href: '/characters', icon: Users },
  { title: 'Décors & scènes', detail: 'Prépare les lieux, l’ambiance et les plans.', href: '/scenes', icon: Layers3 },
  { title: 'Montage MP4', detail: 'Assemble tes clips et exporte ton film.', href: '/mp4-studio', icon: Film },
  { title: 'Mes projets', detail: 'Retrouve tes créations et ton travail en cours.', href: '/projects', icon: FolderOpen },
];

const projects = [
  { title: 'Le Destin d’une Famille Fraise', kind: 'Série CGI 3D', scenes: '20 scènes', tone: 'berry', mark: '🍓' },
  { title: 'La cité du futur', kind: 'Concept 3D', scenes: '6 scènes', tone: 'blue', mark: '🌆' },
  { title: 'Mini aventure animée', kind: 'Animation 2D', scenes: '4 scènes', tone: 'gold', mark: '✨' },
];

export default function Home() {
  return <main className="home-shell">
    <header className="home-top">
      <Link href="/" className="home-brand"><span className="brand-symbol"><Sparkles size={20}/></span><span><strong>monthree</strong><small>AI ANIMATOR</small></span></Link>
      <div className="home-top-right"><span className="online-pill"><i/> Studio créatif</span><Link className="home-profile" href="/account">Mon espace <ChevronRight size={15}/></Link></div>
    </header>

    <section className="home-hero">
      <div className="hero-copy">
        <span className="hero-kicker"><Sparkles size={14}/> TON STUDIO D’ANIMATION IA</span>
        <h1>Ton imagination.<br/><em>En mouvement.</em></h1>
        <p>Imagine une scène, donne vie à tes personnages et crée des vidéos avec l’IA. Toutes tes étapes de création réunies dans un seul studio.</p>
        <div className="hero-actions"><Link href="/render" className="hero-primary"><WandSparkles size={18}/> Créer une vidéo IA <ArrowUpRight size={17}/></Link><Link href="/projects" className="hero-secondary">Explorer mes projets</Link></div>
        <div className="hero-note"><span/> Texte ou image · Clips IA · Montage MP4</div>
      </div>
      <div className="hero-visual">
        <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
        <div className="visual-core"><div className="visual-glow"/><div className="visual-star">✦</div><div className="visual-ring">M</div></div>
        <div className="visual-label label-top"><span className="label-dot"/> STUDIO CRÉATIF <small>01 / IMAGINER</small></div>
        <div className="visual-label label-bottom"><Film size={15}/> Génération & animation <small>Donne vie à ton idée</small></div>
      </div>
    </section>

    <section className="home-section">
      <div className="section-heading"><div><span className="section-kicker">ESPACE DE TRAVAIL</span><h2>Tout ton studio, au même endroit</h2><p>Choisis une étape et avance à ton rythme.</p></div><Link href="/render" className="section-link">Démarrer <ArrowUpRight size={15}/></Link></div>
      <div className="tool-grid">{tools.map((tool) => {const Icon=tool.icon;return <Link href={tool.href} key={tool.title} className={`tool-card ${tool.featured?'tool-featured':''}`}><span className="tool-icon"><Icon size={20}/></span><span className="tool-text"><strong>{tool.title}</strong><small>{tool.detail}</small></span><ArrowUpRight className="tool-arrow" size={17}/></Link>})}</div>
    </section>

    <section className="home-section projects-section">
      <div className="section-heading"><div><span className="section-kicker">REPRENDRE LA CRÉATION</span><h2>Des idées qui prennent forme</h2><p>Quelques projets de départ pour ouvrir ton studio.</p></div><Link href="/projects" className="section-link">Tous les projets <ArrowUpRight size={15}/></Link></div>
      <div className="home-project-grid">{projects.map((p)=><Link href="/projects" key={p.title} className="home-project-card"><div className={`project-art ${p.tone}`}><span className="art-ambient"/><span className="art-mark">{p.mark}</span><span className="art-caption">MONTHREE <i>STUDIO</i></span></div><div className="project-card-info"><span><strong>{p.title}</strong><small>{p.kind} <b>·</b> {p.scenes}</small></span><span className="project-open"><ArrowUpRight size={16}/></span></div></Link>)}</div>
    </section>
    <footer className="home-footer"><span>MONTHREE <b>AI ANIMATOR</b></span><span>Imagine · Anime · Assemble</span><Link href="/plans">Offres & abonnements <ArrowUpRight size={13}/></Link></footer>
  </main>;
}
