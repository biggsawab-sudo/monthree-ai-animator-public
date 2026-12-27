"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clapperboard, Plus, Trash2, Copy, Sparkles } from "lucide-react";
import { getCharacters, getScenes, newId, type Character, type Scene } from "@/lib/studio-store";
import { buildContinuityPrompt, type StoryboardShot } from "@/lib/continuity";

const KEY = "monthree.storyboard.v1";
const shell: React.CSSProperties = { maxWidth: 1000, margin: "0 auto", padding: 28, color: "#f2f3f8" };
const panel: React.CSSProperties = { background: "#151722", border: "1px solid #2c3040", borderRadius: 14, padding: 18, marginBottom: 14 };
const field: React.CSSProperties = { width: "100%", background: "#0f1118", border: "1px solid #333748", borderRadius: 8, padding: 11, color: "#f2f3f8", margin: "6px 0 12px" };
const primary: React.CSSProperties = { background: "#916ce8", border: 0, borderRadius: 8, padding: "10px 15px", color: "white", cursor: "pointer" };
const secondary: React.CSSProperties = { background: "#242632", border: "1px solid #383b49", borderRadius: 8, padding: "9px 12px", color: "#e4e4ec", cursor: "pointer" };

export default function Storyboard() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [shots, setShots] = useState<StoryboardShot[]>([]);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    setCharacters(getCharacters()); setScenes(getScenes());
    try { const saved = localStorage.getItem(KEY); if (saved) setShots(JSON.parse(saved)); } catch {}
  }, []);
  useEffect(() => { if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(shots)); }, [shots]);
  const fullPrompt = useMemo(() => buildContinuityPrompt(shots, characters, scenes), [shots, characters, scenes]);
  function addShot() { setShots(s => [...s, { id: newId(), title: `Plan ${s.length + 1}`, action: "", camera: "Plan moyen, caméra stable", characterIds: [], sceneId: "", duration: 5, dialogue: "" }]); }
  function update(id: string, patch: Partial<StoryboardShot>) { setShots(s => s.map(x => x.id === id ? { ...x, ...patch } : x)); }
  async function copyPrompt() { await navigator.clipboard.writeText(fullPrompt); setCopied(true); setTimeout(() => setCopied(false), 1800); }
  return <main style={shell}>
    <Link href="/" style={{ color: "#b9a2ff", display: "inline-flex", gap: 8, alignItems: "center", marginBottom: 20 }}><ArrowLeft size={16}/> Retour au studio</Link>
    <h1 style={{ fontSize: 30, margin: "0 0 8px" }}>Storyboard & continuité visuelle</h1>
    <p style={{ color: "#a5a8b8", marginBottom: 22 }}>Organise les plans, réutilise tes fiches personnages et décors, et fabrique un prompt qui rappelle les détails visuels d’une scène à l’autre.</p>
    <section style={panel}><h2 style={{ marginTop: 0 }}>Séquence de plans ({shots.length})</h2>
      {shots.map((shot, i) => <article key={shot.id} style={{ borderTop: "1px solid #2c3040", paddingTop: 16, marginTop: 14 }}>
        <h3 style={{ margin: "0 0 10px" }}>Plan {i + 1}</h3>
        <label>Titre du plan</label><input style={field} value={shot.title} onChange={e => update(shot.id, { title: e.target.value })} placeholder="Ex. La rencontre sous la pluie"/>
        <label>Action et émotion</label><textarea style={field} rows={3} value={shot.action} onChange={e => update(shot.id, { action: e.target.value })} placeholder="Décris l'action, l'expression et le mouvement..."/>
        <label>Personnages présents</label><select multiple style={{ ...field, minHeight: 80 }} value={shot.characterIds} onChange={e => update(shot.id, { characterIds: Array.from(e.target.selectedOptions, o => o.value) })}>{characters.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <label>Décor</label><select style={field} value={shot.sceneId} onChange={e => update(shot.id, { sceneId: e.target.value })}><option value="">Choisir un décor enregistré</option>{scenes.map(s => <option key={s.id} value={s.id}>{s.name} — {s.location}</option>)}</select>
        <label>Caméra et cadrage</label><input style={field} value={shot.camera} onChange={e => update(shot.id, { camera: e.target.value })}/>
        <label>Dialogue / texte à l'écran (facultatif)</label><input style={field} value={shot.dialogue} onChange={e => update(shot.id, { dialogue: e.target.value })}/>
        <label>Durée en secondes</label><input style={field} type="number" min={1} max={30} value={shot.duration} onChange={e => update(shot.id, { duration: Math.max(1, Number(e.target.value)) })}/>
        <button style={secondary} onClick={() => setShots(s => s.filter(x => x.id !== shot.id))}><Trash2 size={14} style={{ verticalAlign: "middle" }}/> Supprimer le plan</button>
      </article>)}
      <button style={{ ...primary, marginTop: 16 }} onClick={addShot}><Plus size={16} style={{ verticalAlign: "middle" }}/> Ajouter un plan</button>
    </section>
    <section style={panel}><h2><Sparkles size={18} style={{ verticalAlign: "middle" }}/> Prompt de continuité généré</h2><p style={{ color: "#a5a8b8" }}>Le prompt réunit les descriptions visuelles fixes des personnages, les détails des décors et les actions de chaque plan. Vérifie-le avant de l'envoyer au moteur vidéo.</p><textarea readOnly rows={12} style={{ ...field, whiteSpace: "pre-wrap" }} value={fullPrompt}/><button style={primary} onClick={copyPrompt}><Copy size={15} style={{ verticalAlign: "middle" }}/> {copied ? "Copié !" : "Copier le prompt"}</button></section>
    <p style={{ color: "#85899a", fontSize: 13 }}>Storyboard sauvegardé dans le stockage local de ce navigateur. Il n’est pas encore synchronisé dans le cloud.</p>
  </main>;
}
