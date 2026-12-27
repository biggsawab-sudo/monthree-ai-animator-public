"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileJson, FileText, PackageCheck } from "lucide-react";
import { getCharacters, getScenes } from "@/lib/studio-store";
import { buildContinuityPrompt, type StoryboardShot } from "@/lib/continuity";

const KEY = "monthree.storyboard.v1";
const shell: React.CSSProperties = { maxWidth: 1000, margin: "0 auto", padding: 28, color: "#f2f3f8" };
const panel: React.CSSProperties = { background: "#151722", border: "1px solid #2c3040", borderRadius: 14, padding: 20, marginTop: 18 };
const button: React.CSSProperties = { display: "inline-flex", gap: 8, alignItems: "center", background: "#916ce8", border: 0, borderRadius: 8, padding: "12px 16px", color: "white", cursor: "pointer", fontWeight: 700 };
const secondary: React.CSSProperties = { ...button, background: "#242632", border: "1px solid #383b49", color: "#e4e4ec" };

export default function ProductionPack() {
  const [shots, setShots] = useState<StoryboardShot[]>([]);
  const [ready, setReady] = useState(false);
  const characters = useMemo(() => getCharacters(), []);
  const scenes = useMemo(() => getScenes(), []);
  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setShots(JSON.parse(raw)); }
    catch { /* Show empty state if local project data is malformed. */ }
    setReady(true);
  }, []);
  const prompt = useMemo(() => buildContinuityPrompt(shots, characters, scenes), [shots, characters, scenes]);
  const totalSeconds = shots.reduce((sum, shot) => sum + (Number(shot.duration) || 0), 0);
  const pack = { app: "Monthree AI Animator", format: "storyboard-production-pack-v1", estimatedDurationSeconds: totalSeconds, shots, continuityPrompt: prompt, characterBible: characters, sceneBible: scenes };

  function download(name: string, content: string, type: string) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = name; anchor.click();
    URL.revokeObjectURL(url);
  }

  return <main style={shell}>
    <Link href="/storyboard" style={{ display: "inline-flex", gap: 8, alignItems: "center", color: "#b9a2ff", marginBottom: 20 }}><ArrowLeft size={16}/> Retour au storyboard</Link>
    <h1 style={{ fontSize: 32, margin: "0 0 8px" }}>Pack de production</h1>
    <p style={{ color: "#a5a8b8", lineHeight: 1.6 }}>Prépare un dossier à transmettre à un moteur vidéo ou à un collaborateur : plans, personnages, décors et prompt global de continuité.</p>
    {!ready ? <p>Chargement du storyboard…</p> : shots.length === 0 ? <section style={panel}><h2>Aucun plan trouvé</h2><p>Crée d’abord une séquence dans le storyboard. Elle sera sauvegardée automatiquement dans ce navigateur.</p><Link href="/storyboard" style={button}>Ouvrir le storyboard</Link></section> : <>
      <section style={panel}><PackageCheck size={22} color="#b9a2ff"/><h2 style={{ margin: "10px 0" }}>{shots.length} plans · {Math.floor(totalSeconds / 60)} min {totalSeconds % 60} s</h2><p style={{ color: "#a5a8b8" }}>{characters.length} fiches personnages · {scenes.length} décors · Prompt de continuité inclus</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
          <button style={button} onClick={() => download("monthree-production-pack.json", JSON.stringify(pack, null, 2), "application/json")}><FileJson size={17}/> Exporter le pack JSON</button>
          <button style={secondary} onClick={() => download("monthree-prompts-plans.txt", prompt, "text/plain;charset=utf-8")}><FileText size={17}/> Télécharger le prompt TXT</button>
        </div>
      </section>
      <section style={panel}><h2>Plans inclus</h2>{shots.map((shot, i) => <article key={shot.id} style={{ borderTop: "1px solid #2c3040", padding: "14px 0" }}><strong>Plan {i + 1} — {shot.title}</strong><p style={{ color: "#a5a8b8", whiteSpace: "pre-wrap" }}>{shot.action || "Action à préciser"} · {shot.duration}s</p></article>)}</section>
      <section style={panel}><h2>Prompt de continuité</h2><p style={{ color: "#a5a8b8" }}>Il rappelle au moteur les détails des personnages, décors et règles de cohérence entre les plans.</p><textarea readOnly value={prompt} rows={12} style={{ width: "100%", background: "#0f1118", color: "#f2f3f8", border: "1px solid #333748", borderRadius: 8, padding: 12, whiteSpace: "pre-wrap" }}/></section>
    </>}
    <p style={{ color: "#85899a", fontSize: 13, marginTop: 20 }}>Le pack est assemblé à partir des données locales du studio. Il n’envoie aucun contenu à un service externe et ne lance pas lui-même la génération vidéo.</p>
  </main>;
}
