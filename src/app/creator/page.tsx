"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, Film, Image as ImageIcon, Clapperboard, Download, LoaderCircle, WandSparkles } from "lucide-react";

type Job = { requestId: string; model: string; status: string; videoUrl?: string | null; error?: string };
const looks = ["Cinématique réaliste", "Animation 3D CGI", "Anime", "Publicité premium", "Fantaisie épique", "Documentaire"];
const cameras = ["Travelling avant", "Panoramique lent", "Caméra à l'épaule", "Orbit 360°", "Plan fixe", "Drone aérien"];

export default function CreatorStudio() {
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState<"text" | "image">("text");
  const [imageUrl, setImageUrl] = useState("");
  const [duration, setDuration] = useState(5);
  const [ratio, setRatio] = useState("9:16");
  const [look, setLook] = useState(looks[0]);
  const [camera, setCamera] = useState(cameras[0]);
  const [busy, setBusy] = useState(false);
  const [job, setJob] = useState<Job | null>(null);
  const [error, setError] = useState("");

  async function create() {
    setError(""); setJob(null); setBusy(true);
    const finalPrompt = `${prompt}. Visual style: ${look}. Camera: ${camera}. Smooth cinematic motion, coherent scene, detailed lighting.`;
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: finalPrompt, mode, imageUrl: mode === "image" ? imageUrl : undefined, duration, aspectRatio: ratio }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Impossible de lancer la génération.");
      let current: Job = data; setJob(current);
      for (let i = 0; i < 90; i++) {
        await new Promise(r => setTimeout(r, 4000));
        const check = await fetch("/api/generate/" + encodeURIComponent(data.requestId));
        const next = await check.json();
        if (!check.ok) throw new Error(next.error || "Erreur de suivi.");
        current = next; setJob(current);
        if (current.status === "COMPLETED") { if (!current.videoUrl) throw new Error("Génération terminée mais aucune vidéo renvoyée."); break; }
        if (["FAILED", "ERROR"].includes(current.status)) throw new Error(current.error || "Le moteur IA a échoué.");
      }
      if (current.status !== "COMPLETED") setError("La génération continue côté serveur. Réf. " + data.requestId + " — revenez vérifier son état.");
    } catch (e) { setError(e instanceof Error ? e.message : "Une erreur est survenue."); }
    finally { setBusy(false); }
  }

  return <main className="creator-page">
    <style jsx global>{`
      .creator-page{min-height:100vh;background:#0b0d12;color:#f4f5fa;padding:0 24px 60px}.creator-top{max-width:1180px;margin:auto;height:78px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #252832}.creator-brand{display:flex;align-items:center;gap:11px;color:inherit;text-decoration:none}.creator-logo{width:38px;height:38px;display:grid;place-items:center;border-radius:12px;background:linear-gradient(135deg,#9d7aff,#65b8ff)}.creator-brand b{display:block;font-size:19px}.creator-brand small{display:block;font-size:8px;letter-spacing:2px;color:#8d91a2;margin-top:3px}.creator-back{display:flex;align-items:center;gap:8px;text-decoration:none;color:#a9adbb;font-size:12px}.creator-heading{max-width:1180px;margin:52px auto 34px}.creator-kicker{display:flex;align-items:center;gap:8px;color:#a58cff;font-size:10px;font-weight:800;letter-spacing:2px}.creator-heading h1{font-size:clamp(32px,5vw,52px);letter-spacing:-2px;margin:13px 0 10px;line-height:1.1}.creator-heading h1 em{font-style:normal;background:linear-gradient(90deg,#a38aff,#70c6ff);background-clip:text;color:transparent}.creator-heading p{max-width:640px;color:#999eaf;font-size:14px;line-height:1.7}.creator-layout{max-width:1180px;margin:auto;display:grid;grid-template-columns:minmax(0,520px) minmax(0,1fr);gap:22px;align-items:start}.creator-form,.creator-preview{border:1px solid #282c37;background:#12151c;border-radius:18px;padding:24px}.creator-step{display:flex;gap:13px;align-items:center;margin-bottom:17px}.creator-step>span{font-size:11px;font-weight:800;color:#9c86ff;background:#28223b;padding:8px 9px;border-radius:8px}.creator-step h2{font-size:15px;margin:0 0 4px}.creator-step p{font-size:11px;color:#8d93a3;margin:0}.creator-tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:20px}.creator-tabs button{background:#171a22;border:1px solid #303440;color:#aeb3c2;border-radius:10px;padding:12px 8px;display:flex;gap:8px;justify-content:center;align-items:center;font-size:12px}.creator-tabs button.active{background:#272139;border-color:#8c75e6;color:#d9ceff}.creator-label{display:block;color:#a7acba;font-size:11px;font-weight:650;margin:16px 0}.creator-label textarea,.creator-label input,.creator-label select{display:block;width:100%;margin-top:8px;background:#0d1016;border:1px solid #303440;border-radius:10px;padding:13px;color:#e8eaf2;font:inherit;font-size:13px;outline:none}.creator-label textarea{resize:vertical;line-height:1.6}.creator-label textarea:focus,.creator-label input:focus,.creator-label select:focus{border-color:#8975d8}.creator-options{display:grid;grid-template-columns:1fr 1fr;gap:12px}.creator-generate{width:100%;margin-top:8px;border:0;border-radius:11px;padding:15px;background:linear-gradient(100deg,#9b7aff,#6baeff);color:#0b0d12;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:9px;cursor:pointer}.creator-generate:disabled{opacity:.55;cursor:default}.creator-note{font-size:10px;line-height:1.6;color:#777e90;margin:12px 0 0}.creator-preview{min-height:570px;display:flex;flex-direction:column}.preview-top,.preview-footer{display:flex;justify-content:space-between;align-items:center;color:#83899a;font-size:9px;letter-spacing:1.4px}.preview-live{display:flex;align-items:center;gap:6px;color:#9ba1b1}.preview-live i{width:6px;height:6px;border-radius:50%;background:#70d5a0}.preview-empty{flex:1;min-height:440px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.preview-orbit{width:120px;height:120px;border:1px solid #393248;border-radius:50%;display:grid;place-items:center;position:relative;color:#a68aff;background:radial-gradient(circle,#2c2445,#12151c 70%);margin-bottom:28px}.preview-orbit span{position:absolute;inset:-14px;border:1px solid #252b3a;border-radius:50%;transform:rotate(30deg) scaleX(.6)}.preview-orbit span:nth-child(2){transform:rotate(-30deg) scaleX(.6);border-color:#3d3152}.preview-empty b{font-size:14px}.preview-empty p{font-size:11px;color:#858b9b}.creator-video{width:100%;max-height:500px;object-fit:contain;margin:22px auto;border-radius:12px;background:#08090c}.creator-progress{display:flex;align-items:center;gap:8px;color:#c2b6ff;font-size:12px;margin-top:15px}.creator-progress small{margin-left:auto;color:#7e8495;font-size:10px}.creator-error{margin-top:15px;color:#ffb9b9;background:#3a2024;padding:12px;border-radius:9px;font-size:12px}.creator-download{margin-top:15px;display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border:1px solid #50436f;border-radius:9px;color:#c9baff;text-decoration:none;font-size:12px}.preview-footer{border-top:1px solid #272b35;padding-top:15px;letter-spacing:0}.preview-footer span:first-child{display:flex;align-items:center;gap:7px}.spin{animation:creator-spin 1s linear infinite}@keyframes creator-spin{to{transform:rotate(360deg)}}@media(max-width:850px){.creator-layout{grid-template-columns:1fr}.creator-preview{min-height:400px}.preview-empty{min-height:300px}.creator-heading{margin-top:35px}.creator-form,.creator-preview{padding:18px}}@media(max-width:420px){.creator-page{padding:0 13px 35px}.creator-top{height:65px}.creator-heading h1{letter-spacing:-1.3px}.creator-back{font-size:10px}.creator-options{gap:8px}}
    `}</style>
    <header className="creator-top"><Link href="/" className="creator-brand"><span className="creator-logo"><Sparkles size={20}/></span><span><b>monthree</b><small>AI MOTION STUDIO</small></span></Link><Link href="/" className="creator-back"><ArrowLeft size={16}/> Studio principal</Link></header>
    <div className="creator-heading"><span className="creator-kicker"><WandSparkles size={15}/> CRÉATEUR VIDÉO IA</span><h1>Votre vision. <em>En mouvement.</em></h1><p>Composez un plan, dirigez la caméra et donnez vie à votre idée dans un espace de création conçu par Monthree.</p></div>
    <div className="creator-layout"><section className="creator-form">
      <div className="creator-step"><span>01</span><div><h2>Point de départ</h2><p>Choisissez comment construire votre scène.</p></div></div>
      <div className="creator-tabs"><button className={mode === "text" ? "active" : ""} onClick={() => setMode("text")}><Clapperboard size={16}/> Texte vers vidéo</button><button className={mode === "image" ? "active" : ""} onClick={() => setMode("image")}><ImageIcon size={16}/> Image vers vidéo</button></div>
      {mode === "image" && <label className="creator-label">URL publique de votre image<input value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="https://…/image.jpg"/></label>}
      <label className="creator-label">Décrivez votre scène<textarea rows={5} value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Une héroïne marche dans une rue futuriste sous la pluie. Reflets néon, mouvement fluide…"/></label>
      <div className="creator-step"><span>02</span><div><h2>Direction artistique</h2><p>Définissez l'ambiance et le mouvement.</p></div></div>
      <label className="creator-label">Style visuel<select value={look} onChange={e => setLook(e.target.value)}>{looks.map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="creator-label">Mouvement caméra<select value={camera} onChange={e => setCamera(e.target.value)}>{cameras.map(x => <option key={x}>{x}</option>)}</select></label>
      <div className="creator-options"><label className="creator-label">Durée<select value={duration} onChange={e => setDuration(Number(e.target.value))}><option value={5}>5 secondes</option><option value={10}>10 secondes</option><option value={15}>15 secondes</option></select></label><label className="creator-label">Format<select value={ratio} onChange={e => setRatio(e.target.value)}><option>9:16</option><option>16:9</option><option>1:1</option></select></label></div>
      <button className="creator-generate" onClick={create} disabled={busy || prompt.trim().length < 8 || (mode === "image" && !imageUrl.trim())}>{busy ? <><LoaderCircle className="spin" size={18}/> Génération en cours…</> : <><Sparkles size={18}/> Générer ma vidéo</>}</button><p className="creator-note">Le calcul vidéo utilise un moteur IA configuré côté serveur. Sa disponibilité dépend de l'accès au modèle et des ressources de calcul.</p>
    </section><section className="creator-preview"><div className="preview-top"><span>APERÇU DU RENDU</span><span className="preview-live"><i/> WORKSPACE</span></div>{job?.videoUrl ? <video controls autoPlay className="creator-video" src={job.videoUrl}/> : <div className="preview-empty"><div className="preview-orbit"><span/><span/><Sparkles size={32}/></div><b>Votre prochaine création</b><p>Le rendu apparaîtra ici après la génération.</p></div>}{busy && <div className="creator-progress"><LoaderCircle size={16} className="spin"/> Le moteur traite votre scène…<small>{job?.requestId || "en préparation"}</small></div>}{error && <div className="creator-error">{error}</div>}{job?.videoUrl && <a className="creator-download" href={job.videoUrl} target="_blank" rel="noreferrer" download><Download size={16}/> Télécharger la vidéo MP4</a>}<div className="preview-footer"><span><Film size={14}/> Création Monthree</span><span>MP4 · HD selon moteur</span></div></section></div>
  </main>;
}
