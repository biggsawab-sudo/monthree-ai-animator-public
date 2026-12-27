'use client';
import {useEffect,useState} from "react";
import Link from "next/link";
import {ArrowLeft,Plus,Trash2} from "lucide-react";
import {getCharacters,saveCharacters,newId,type Character} from "@/lib/studio-store";
export default function Characters(){
 const [items,setItems]=useState<Character[]>([]),[name,setName]=useState(""),[description,setDescription]=useState(""),[visualPrompt,setVisualPrompt]=useState("");
 useEffect(()=>setItems(getCharacters()),[]);
 function add(){if(!name.trim()||!visualPrompt.trim())return;const next=[{id:newId(),name:name.trim(),description,visualPrompt,createdAt:new Date().toISOString()},...items];setItems(next);saveCharacters(next);setName("");setDescription("");setVisualPrompt("")}
 function del(id:string){const next=items.filter(x=>x.id!==id);setItems(next);saveCharacters(next)}
 return <main style={wrap}><Link href="/" style={link}><ArrowLeft size={16}/> Retour au studio</Link><h1>Personnages persistants</h1><p>Crée une fiche de référence par personnage pour conserver son identité et son apparence dans tes prochaines scènes. Les données sont enregistrées dans ce navigateur.</p><section style={panel}><h2>Ajouter un personnage</h2><input style={field} value={name} onChange={e=>setName(e.target.value)} placeholder="Nom du personnage"/><input style={field} value={description} onChange={e=>setDescription(e.target.value)} placeholder="Rôle, personnalité, caractéristiques"/><textarea style={field} rows={5} value={visualPrompt} onChange={e=>setVisualPrompt(e.target.value)} placeholder="Prompt visuel fixe : forme, couleurs, vêtements, visage, proportions…"/><button style={primary} onClick={add}><Plus size={16}/> Enregistrer</button></section><h2>Bibliothèque ({items.length})</h2><div style={grid}>{items.map(x=><article style={panel} key={x.id}><h3>{x.name}</h3><p>{x.description}</p><p style={{whiteSpace:"pre-wrap"}}>{x.visualPrompt}</p><button style={secondary} onClick={()=>del(x.id)}><Trash2 size={14}/> Supprimer</button></article>)}</div>{!items.length&&<p>Aucun personnage enregistré.</p>}</main>;
}
const wrap:React.CSSProperties={maxWidth:950,margin:"0 auto",padding:28,color:"#f2f3f8"};
const link:React.CSSProperties={display:"inline-flex",gap:8,color:"#b9a2ff",alignItems:"center"};
const panel:React.CSSProperties={background:"#151722",border:"1px solid #2c3040",borderRadius:14,padding:18,display:"grid",gap:12};
const field:React.CSSProperties={width:"100%",background:"#0f1118",border:"1px solid #333748",borderRadius:8,padding:12,color:"#f2f3f8"};
const primary:React.CSSProperties={display:"inline-flex",alignItems:"center",gap:8,background:"#916ce8",border:0,borderRadius:8,padding:"12px 16px",color:"white",cursor:"pointer"};
const secondary:React.CSSProperties={display:"inline-flex",alignItems:"center",gap:8,background:"#242632",border:"1px solid #383b49",borderRadius:8,padding:"8px 12px",color:"#e4e4ec",cursor:"pointer"};
const grid:React.CSSProperties={display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:12};
