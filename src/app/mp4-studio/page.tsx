'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { ArrowLeft, Film, Upload, Download, LoaderCircle, Trash2 } from 'lucide-react';

type Clip = { file: File; id: string };

export default function Mp4StudioPage() {
  const [clips, setClips] = useState<Clip[]>([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState('');
  const [resultUrl, setResultUrl] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  function addFiles(files: FileList | null) {
    if (!files) return;
    const videos = Array.from(files).filter((f) => f.type.startsWith('video/') || /\.(mp4|mov|webm|mkv|avi)$/i.test(f.name));
    if (!videos.length) { setError('Choisis des fichiers vidéo (MP4, MOV, WebM…).'); return; }
    setError('');
    setResultUrl((old) => { if (old) URL.revokeObjectURL(old); return ''; });
    setClips((old) => [...old, ...videos.map((file) => ({ file, id: crypto.randomUUID() }))]);
  }

  function removeClip(id: string) { setClips((old) => old.filter((c) => c.id !== id)); }

  async function assemble() {
    if (clips.length < 2) { setError('Ajoute au moins deux clips pour les assembler.'); return; }
    const totalBytes = clips.reduce((sum, c) => sum + c.file.size, 0);
    if (totalBytes > 600 * 1024 * 1024) { setError('Limite conseillée : 600 Mo de fichiers source sur cet appareil.'); return; }
    setBusy(true); setError(''); setProgress('Chargement du moteur FFmpeg WebAssembly…');
    try {
      const { FFmpeg } = await import('@ffmpeg/ffmpeg');
      const { fetchFile, toBlobURL } = await import('@ffmpeg/util');
      const ffmpeg = new FFmpeg();
      ffmpeg.on('progress', ({ progress: p }) => setProgress(`Assemblage et encodage : ${Math.round(p * 100)} %`));
      ffmpeg.on('log', ({ message }) => {
        if (/frame=/.test(message)) setProgress('Encodage MP4 en cours…');
      });
      const base = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd';
      await ffmpeg.load({
        coreURL: await toBlobURL(`${base}/ffmpeg-core.js`, 'text/javascript'),
        wasmURL: await toBlobURL(`${base}/ffmpeg-core.wasm`, 'application/wasm'),
      });
      setProgress('Préparation des clips…');
      const filters: string[] = [];
      const inputs: string[] = [];
      for (let i = 0; i < clips.length; i++) {
        const ext = clips[i].file.name.split('.').pop()?.toLowerCase() || 'mp4';
        const name = `input_${i}.${ext.replace(/[^a-z0-9]/g, '')}`;
        await ffmpeg.writeFile(name, await fetchFile(clips[i].file));
        inputs.push('-i', name);
        filters.push(`[${i}:v]scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30,format=yuv420p[v${i}]`);
      }
      const joined = clips.map((_, i) => `[v${i}]`).join('');
      const filter = `${filters.join(';')};${joined}concat=n=${clips.length}:v=1:a=0[outv]`;
      setProgress('Assemblage et encodage en MP4…');
      await ffmpeg.exec([...inputs, '-filter_complex', filter, '-map', '[outv]', '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '24', '-movflags', '+faststart', 'monthree-final.mp4']);
      const data = await ffmpeg.readFile('monthree-final.mp4');
      const blob = new Blob([data as BlobPart], { type: 'video/mp4' });
      setResultUrl(URL.createObjectURL(blob));
      setProgress('MP4 final prêt à télécharger.');
      await ffmpeg.terminate();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Échec du montage. Vérifie les formats et la mémoire disponible.');
      setProgress('');
    } finally { setBusy(false); }
  }

  return <main style={wrap}>
    <Link href="/sequence-editor" style={link}><ArrowLeft size={16}/> Retour à l’organisateur</Link>
    <h1 style={{fontSize:32,margin:'22px 0 8px'}}>Assemblage vidéo MP4</h1>
    <p style={{color:'#a5a8b5',lineHeight:1.6}}>Importe tes clips, organise-les dans l’ordre et encode un vrai fichier MP4 directement sur ton appareil avec FFmpeg WebAssembly. Les fichiers ne sont pas envoyés à Monthree.</p>
    <section style={panel}>
      <button style={primary} onClick={()=>inputRef.current?.click()} disabled={busy}><Upload size={17}/> Ajouter des vidéos</button>
      <input ref={inputRef} type="file" accept="video/*,.mov,.mkv,.avi" multiple hidden onChange={(e)=>addFiles(e.target.files)}/>
      <p style={{color:'#a5a8b5',fontSize:13}}>Clips : {clips.length} · {Math.round(clips.reduce((s,c)=>s+c.file.size,0)/1024/1024)} Mo · limite recommandée 600 Mo</p>
      {clips.map((c,i)=><div key={c.id} style={clipRow}><span>{i+1}. {c.file.name}</span><button style={remove} onClick={()=>removeClip(c.id)} disabled={busy} aria-label="Supprimer le clip"><Trash2 size={16}/></button></div>)}
      {clips.length===0&&<p style={{color:'#778094'}}>Aucun clip importé.</p>}
      <button style={primary} onClick={assemble} disabled={busy||clips.length<2}>{busy?<LoaderCircle size={17} className="spin"/>:<Film size={17}/>} {busy?'Montage en cours…':'Assembler et encoder le MP4'}</button>
      {progress&&<p role="status" style={{color:'#b9a2ff',marginTop:14}}>{progress}</p>}
      {error&&<p role="alert" style={{color:'#ff9b9b',marginTop:14}}>{error}</p>}
      {resultUrl&&<div style={{marginTop:20}}><video controls src={resultUrl} style={{width:'100%',maxHeight:440,borderRadius:12}}/><a href={resultUrl} download="monthree-final.mp4" style={{...primary,textDecoration:'none',marginTop:12}}><Download size={17}/> Télécharger le MP4 final</a></div>}
    </section>
    <p style={{fontSize:13,color:'#7f8799',lineHeight:1.6}}>Le moteur normalise l’image en 1280×720, 30 images/s, puis encode en H.264 MP4. Cette version assemble la vidéo sans piste audio (l’audio d’origine n’est pas conservé). Le traitement utilise la mémoire du navigateur : pour de gros projets, un moteur serveur FFmpeg sera nécessaire.</p>
  </main>;
}
const wrap: React.CSSProperties={maxWidth:900,margin:'0 auto',padding:'28px 20px 60px',color:'#f2f3f8'};
const panel: React.CSSProperties={background:'#151722',border:'1px solid #2c3040',borderRadius:16,padding:22,marginTop:24};
const clipRow: React.CSSProperties={display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,padding:'12px 0',borderBottom:'1px solid #303444',overflowWrap:'anywhere'};
const primary: React.CSSProperties={display:'inline-flex',alignItems:'center',justifyContent:'center',gap:9,background:'#916ce8',color:'#fff',border:0,borderRadius:9,padding:'12px 16px',fontWeight:700,cursor:'pointer',marginTop:12};
const remove: React.CSSProperties={background:'#282b37',color:'#e4e4ec',border:'1px solid #383b49',borderRadius:8,padding:9,cursor:'pointer'};
const link: React.CSSProperties={display:'inline-flex',alignItems:'center',gap:8,color:'#b9a2ff',textDecoration:'none'};
