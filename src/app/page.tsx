'use client';

import { useState } from 'react';
import { Clapperboard, Sparkles, Film, Layers3, Users, Settings, Plus, Upload, WandSparkles, Play, Clock3, ChevronDown, Image as ImageIcon, MonitorPlay, CircleHelp } from 'lucide-react';

const projects = [
  { title: 'Le Destin d’une Famille Fraise', kind: 'Série CGI · 3D', scenes: 20, color: 'berry' },
  { title: 'La cité du futur', kind: 'Concept · 3D', scenes: 6, color: 'blue' },
  { title: 'Mini aventure anime', kind: 'Animation · 2D', scenes: 4, color: 'gold' },
];

export default function Home() {
  const [mode, setMode] = useState('Texte vers vidéo');
  const [style, setStyle] = useState('CGI 3D cinématographique');
  const [prompt, setPrompt] = useState('Une héroïne découvre une ville futuriste sous la pluie. Travelling caméra, lumières néon, émotion et détails cinématographiques.');
  const [duration, setDuration] = useState('8 secondes');
  const [ratio, setRatio] = useState('9:16 · TikTok');
  const [notice, setNotice] = useState('');

  return <main className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Sparkles size={20}/></div><div><strong>monthree</strong><small>AI ANIMATOR</small></div></div>
      <div className="workspace"><span className="workspace-dot"/> Studio créatif <ChevronDown size={15}/></div>
      <p className="nav-label">ESPACE DE CRÉATION</p>
      <nav><a className="active" href="/"><WandSparkles size={18}/> Générateur IA</a><a href="/projects"><Film size={18}/> Mes projets</a><a href="/characters"><Users size={18}/> Personnages</a><a href="/scenes"><Layers3 size={18}/> Décors & scènes</a><a href="/storyboard"><Clapperboard size={18}/> Storyboard</a><a href="/render"><MonitorPlay size={18}/> Rendu vidéo</a><a href="/account">☁️ Compte & sauvegarde cloud</a></nav>
      <div className="side-bottom"><a href="/render"><Settings size={18}/> Moteur de rendu</a><a href="/projects"><CircleHelp size={18}/> Centre de création</a><div className="profile"><div className="avatar">M</div><div><b>Mon studio</b><small>Plan créatif</small></div><ChevronDown size={16}/></div></div>
    </aside>
    <section className="main-area">
      <header className="topbar"><div className="crumb">Studio <span>/</span> <b>Générateur IA</b></div><div className="top-actions"><span className="status"><i/> Prototype du studio</span><button className="btn-light" onClick={() => window.location.href="/projects"}><Plus size={16}/> Nouveau projet</button></div></header>
      <div className="content">
        <div className="welcome"><div><div className="eyebrow"><Sparkles size={14}/> TON STUDIO D’ANIMATION IA</div><h1>Donne vie à ton <em>imagination.</em></h1><p>Crée des scènes, anime tes personnages et prépare ton prochain film.</p></div><div className="hero-orb"><span>✦</span><div className="orb-ring"/></div></div>
        <div className="studio-grid">
          <section className="generator panel"><div className="panel-head"><div><h2>Créer une animation</h2><p>Décris ce que tu veux voir à l’écran.</p></div><span className="beta">STUDIO</span></div>
            <div className="field-label">MODE DE CRÉATION</div><div className="mode-tabs">{['Texte vers vidéo','Image vers vidéo','Scène / storyboard'].map(m=><button key={m} className={mode===m?'selected':''} onClick={()=>setMode(m)}>{m==='Texte vers vidéo'?<Sparkles size={16}/>:m==='Image vers vidéo'?<ImageIcon size={16}/>:<Clapperboard size={16}/>} {m}</button>)}</div>
            <label className="field-label" htmlFor="prompt">DESCRIPTION DE LA SCÈNE</label><textarea id="prompt" value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Décris ton animation, les personnages, les mouvements de caméra et l’ambiance…"/><div className="prompt-footer"><span>✧ Descriptions détaillées = meilleurs résultats</span><span>{prompt.length} caractères</span></div>
            <div className="upload-box"><div className="upload-icon"><Upload size={18}/></div><div><b>Ajouter une image de référence</b><small>Personnage, décor ou première image · bientôt connecté</small></div><button onClick={()=>window.location.href="/characters"}>Parcourir</button></div>
            <div className="settings-row"><div><label className="field-label">STYLE VISUEL</label><select value={style} onChange={e=>setStyle(e.target.value)}><option>CGI 3D cinématographique</option><option>Anime japonais</option><option>Cartoon 3D</option><option>Animation 2D dessinée</option><option>Réaliste</option></select></div><div><label className="field-label">DURÉE</label><select value={duration} onChange={e=>setDuration(e.target.value)}><option>5 secondes</option><option>8 secondes</option><option>10 secondes</option><option>15 secondes</option></select></div><div><label className="field-label">FORMAT</label><select value={ratio} onChange={e=>setRatio(e.target.value)}><option>9:16 · TikTok</option><option>16:9 · YouTube</option><option>1:1 · Carré</option></select></div></div>
            <button className="generate" onClick={()=>setNotice('Interface prête ! Le moteur IA vidéo et le calcul GPU restent à connecter avant la génération réelle.')}><Sparkles size={18}/> Préparer ma génération <span>→</span></button>{notice&&<div className="notice">{notice}</div>}
          </section>
          <section className="preview panel"><div className="panel-head"><div><h2>Aperçu de la scène</h2><p>Ton rendu apparaîtra ici.</p></div><button className="icon-btn"><MonitorPlay size={18}/></button></div><div className="preview-frame"><div className="preview-art"><div className="planet"/><div className="mountain m1"/><div className="mountain m2"/><div className="city"><i/><i/><i/><i/><i/></div><div className="character"><div className="head"/><div className="body"/><div className="leg l1"/><div className="leg l2"/></div><div className="scene-tag"><span/> SCÈNE À GÉNÉRER</div><div className="preview-center"><div className="play-circle"><Play size={22} fill="currentColor"/></div><b>Ton imagination, en mouvement</b><small>Décris ta scène puis prépare la génération</small></div></div><div className="frame-controls"><span><Clock3 size={14}/> {duration}</span><span>{ratio}</span><span>{style}</span></div></div><div className="preview-tip"><Sparkles size={16}/><span><b>Conseil créatif</b><small>Décris le mouvement de caméra, l’éclairage et l’émotion pour donner du caractère à ta scène.</small></span></div></section>
        </div>
        <div className="projects-head"><div><h2>Reprendre la création</h2><p>Tes idées et projets récents.</p></div><button className="text-btn">Voir tous les projets →</button></div><div className="project-cards">{projects.map((p,i)=><article className="project-card" key={p.title}><div className={`project-cover ${p.color}`}><div className="cover-glow"/><div className="cover-shape">{i===0?'🍓':i===1?'✦':'月'}</div><span className="cover-type">{p.kind}</span></div><div className="project-info"><b>{p.title}</b><small>{p.scenes} scènes · Projet récent</small><button aria-label={`Ouvrir ${p.title}`}><Play size={14}/></button></div></article>)}</div>
        <footer>MONTHREE AI ANIMATOR <span>·</span> Crée sans limite à ton imagination.</footer>
      </div>
    </section>
  </main>;
}
