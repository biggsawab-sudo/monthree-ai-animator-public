'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus, Trash2, Play, LoaderCircle, Download, Film } from 'lucide-react';

type Shot = { id: string; title: string; prompt: string; duration: number; status: 'ready'|'submitting'|'queued'|'running'|'done'|'error'; requestId?: string; url?: string; error?: string };
const KEY = 'monthree.batch-render.v1';
const starter: Shot[] = [{ id: '1', title: 'Plan 1 — ouverture', prompt: 'Plan d’ouverture cinématographique, décor détaillé, caméra fluide, ambiance immersive. Décrire précisément le sujet, le mouvement et la lumière.', duration: 5, status: 'ready' }];

export default function BatchRender() {
  const [shots, setShots] = useState<Shot[]>(starter);
  const [running, setRunning] = useState(false);
  const [notice, setNotice] = useState('');
  useEffect(() => { try { const saved = localStorage.getItem(KEY); if (saved) setShots(JSON.parse(saved)); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(shots)); } catch {} }, [shots]);

  function update(id: string, patch: Partial<Shot>) { setShots(s => s.map(x => x.id === id ? { ...x, ...patch } : x)); }
  function add() { setShots(s => [...s, { id: crypto.randomUUID(), title: `Plan ${s.length + 1}`, prompt: '', duration: 5, status: 'ready' }]); }
  async function runQueue() {
    if (running) return;
    const pending = shots.filter(s => s.prompt.trim() && s.status !== 'done');
    if (!pending.length) { setNotice('Ajoute une description à au moins un plan.'); return; }
    setRunning(true); setNotice('File lancée : les plans sont soumis l’un après l’autre.');
    try {
      for (const shot of pending) {
        update(shot.id, { status: 'submitting', error: undefined });
        try {
          const response = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: shot.prompt, mode: 'text', duration: shot.duration, aspectRatio: '9:16' }) });
          const job = await response.json();
          if (!response.ok || !job.requestId) throw new Error(job.error || 'Soumission refusée');
          update(shot.id, { status: 'queued', requestId: job.requestId });
          let finalJob: any = job;
          for (let attempt = 0; attempt < 120; attempt++) {
            await new Promise(r => setTimeout(r, 5000));
            const check = await fetch('/api/generate/' + encodeURIComponent(job.requestId));
            finalJob = await check.json();
            if (!check.ok) throw new Error(finalJob.error || 'Échec du suivi');
            update(shot.id, { status: finalJob.status === 'COMPLETED' ? 'done' : finalJob.status === 'FAILED' || finalJob.status === 'ERROR' ? 'error' : 'running', url: finalJob.videoUrl || undefined });
            if (finalJob.status === 'COMPLETED') break;
            if (finalJob.status === 'FAILED' || finalJob.status === 'ERROR') throw new Error('Le modèle vidéo a échoué');
            if (attempt === 119) throw new Error('Délai de suivi dépassé. Le job reste consultable avec son identifiant.');
          }
          if (!finalJob.videoUrl && finalJob.status === 'COMPLETED') throw new Error('Job terminé mais URL vidéo absente');
        } catch (e) { update(shot.id, { status: 'error', error: e instanceof Error ? e.message : 'Erreur inconnue' }); }
      }
      setNotice('File terminée. Les clips disponibles sont affichés dans chaque plan.');
    } finally { setRunning(false); }
  }
  const done = shots.filter(s => s.url).length;
  return <main style={{ maxWidth: 980, margin: '0 auto', padding: '28px 20px', color: '#f2f3f8' }}>
    <Link href="/" style={{ color: '#b9a2ff', display: 'inline-flex', gap: 8, alignItems: 'center' }}><ArrowLeft size={16}/> Retour au studio</Link>
    <p style={{ color: '#b9a2ff', marginTop: 24 }}>MONTHREE AI • PRODUCTION</p>
    <h1 style={{ fontSize: 32, margin: '4px 0 8px' }}>Génération multi-plans</h1>
    <p style={{ color: '#a5a7b5', lineHeight: 1.6 }}>Prépare plusieurs plans, puis lance la file. Chaque clip est généré par fal.ai, suivi automatiquement et conservé dans cette page sur cet appareil.</p>
    <section style={{ background: '#151722', border: '1px solid #2c3040', borderRadius: 14, padding: 18, marginTop: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}><strong><Film size={18} style={{ verticalAlign: 'middle', marginRight: 8 }}/>Séquence • {shots.length} plans</strong><span style={{ color: '#a5a7b5' }}>{done} clips terminés</span></div>
      {shots.map((shot, i) => <article key={shot.id} style={{ borderTop: '1px solid #2c3040', paddingTop: 18, marginTop: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}><strong>Plan {i + 1}</strong><span style={{ color: shot.status === 'done' ? '#7ce0b0' : shot.status === 'error' ? '#ffb3b3' : '#b9a2ff' }}>{shot.status === 'ready' ? 'Prêt' : shot.status === 'submitting' ? 'Soumission…' : shot.status === 'queued' ? 'En file' : shot.status === 'running' ? 'Génération…' : shot.status === 'done' ? 'Terminé' : 'Erreur'}</span></div>
        <input value={shot.title} onChange={e => update(shot.id, { title: e.target.value })} placeholder="Titre du plan" style={field}/>
        <textarea value={shot.prompt} onChange={e => update(shot.id, { prompt: e.target.value })} rows={4} placeholder="Décris le personnage, le décor, l'action, la caméra, la lumière et l'ambiance…" style={{ ...field, resize: 'vertical' }}/>
        <label style={{ color: '#a5a7b5', fontSize: 13 }}>Durée : {shot.duration} secondes</label><input type="range" min="2" max="15" value={shot.duration} onChange={e => update(shot.id, { duration: Number(e.target.value) })} style={{ width: '100%', accentColor: '#916ce8' }}/>
        {shot.requestId && <small style={{ display: 'block', color: '#85899a', margin: '8px 0' }}>ID job : {shot.requestId}</small>}
        {shot.error && <p style={{ color: '#ffb3b3' }}>{shot.error}</p>}
        {shot.url && <div style={{ marginTop: 12 }}><video src={shot.url} controls style={{ width: '100%', maxHeight: 420, borderRadius: 10 }}/><a href={shot.url} target="_blank" rel="noreferrer" style={{ color: '#b9a2ff', display: 'inline-flex', gap: 8, marginTop: 8 }}><Download size={16}/> Télécharger / ouvrir le clip</a></div>}
        <button onClick={() => setShots(s => s.filter(x => x.id !== shot.id))} disabled={running} style={{ ...secondary, marginTop: 10 }}><Trash2 size={14}/> Retirer ce plan</button>
      </article>)}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}><button onClick={add} disabled={running} style={secondary}><Plus size={16}/> Ajouter un plan</button><button onClick={runQueue} disabled={running} style={primary}>{running ? <LoaderCircle size={16} className="animate-spin"/> : <Play size={16}/>} {running ? 'File en cours…' : 'Lancer la génération séquentielle'}</button></div>
      {notice && <p style={{ color: '#b9a2ff', marginTop: 16 }}>{notice}</p>}
    </section>
    <p style={{ color: '#85899a', fontSize: 13, lineHeight: 1.6, marginTop: 18 }}>Important : chaque plan consomme des crédits du fournisseur fal.ai. Cette page automatise la génération et le suivi, mais ne réalise pas encore l’assemblage final des clips en un MP4 unique. Les résultats et la file sont sauvegardés dans le stockage local du navigateur.</p>
  </main>;
}
const field: React.CSSProperties = { width: '100%', background: '#0f1118', color: '#f2f3f8', border: '1px solid #333748', borderRadius: 8, padding: 12, display: 'block', marginTop: 10, font: 'inherit' };
const secondary: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: 8, background: '#242632', border: '1px solid #383b49', borderRadius: 8, padding: '10px 12px', color: '#e4e4ec', cursor: 'pointer' };
const primary: React.CSSProperties = { ...secondary, background: '#916ce8', color: 'white', border: 0, fontWeight: 700 };
