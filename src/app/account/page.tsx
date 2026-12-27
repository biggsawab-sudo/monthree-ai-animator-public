"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Cloud, LogIn, LogOut, Download } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

type Category = "projects" | "characters" | "scenes" | "storyboards";
const categories: Category[] = ["projects", "characters", "scenes", "storyboards"];
// Match the exact keys used by src/lib/studio-store.ts.
const localKeys: Record<Category, string> = {
  projects: "monthree.projects.v1",
  characters: "monthree.characters.v1",
  scenes: "monthree.scenes.v1",
  storyboards: "monthree.storyboards.v1",
};

export default function AccountPage() {
  const supabase = getSupabaseBrowserClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => setUserEmail(data.user?.email ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user.email ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, [supabase]);

  async function auth(action: "signIn" | "signUp") {
    if (!supabase) return;
    setBusy(true); setMessage("");
    const result = action === "signIn"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });
    setBusy(false);
    if (result.error) setMessage(result.error.message);
    else setMessage(action === "signUp" ? "Compte créé. Vérifie ton e-mail si la confirmation est activée." : "Connexion réussie.");
  }

  async function saveCloud() {
    if (!supabase) return;
    setBusy(true); setMessage("");
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user) { setBusy(false); setMessage("Connecte-toi avant la sauvegarde cloud."); return; }
    const rows = categories.map((category) => {
      let payload: unknown[] = [];
      try { payload = JSON.parse(localStorage.getItem(localKeys[category]) || "[]"); } catch { payload = []; }
      return { user_id: authData.user.id, category, payload };
    });
    const { error } = await supabase.from("studio_documents").upsert(rows, { onConflict: "user_id,category" });
    setBusy(false);
    setMessage(error ? `Erreur de sauvegarde : ${error.message}` : "Sauvegarde cloud terminée pour projets, personnages, décors et storyboard.");
  }

  async function loadCloud() {
    if (!supabase) return;
    if (!window.confirm("Importer les données cloud remplacera les données locales Monthree de ces catégories sur cet appareil. Continuer ?")) return;
    setBusy(true); setMessage("");
    const { data, error } = await supabase.from("studio_documents").select("category,payload");
    if (error) { setBusy(false); setMessage(`Erreur de chargement : ${error.message}`); return; }
    for (const row of data ?? []) {
      if (categories.includes(row.category as Category)) {
        localStorage.setItem(localKeys[row.category as Category], JSON.stringify(row.payload ?? []));
      }
    }
    setBusy(false);
    setMessage("Import cloud terminé. Recharge les pages du studio pour afficher les données.");
  }

  return <main style={wrap}>
    <Link href="/" style={link}><ArrowLeft size={16}/> Retour au studio</Link>
    <h1 style={{fontSize:30,marginBottom:8}}>Compte & sauvegarde cloud</h1>
    <p style={{color:"#a5a8b8",lineHeight:1.6}}>Connecte-toi pour sauvegarder tes projets Monthree sur ton compte Supabase et les récupérer sur un autre appareil.</p>
    {!supabase ? <section style={panel}>
      <h2>Connexion Supabase à configurer</h2>
      <p>Ajoute <code>NEXT_PUBLIC_SUPABASE_URL</code> et <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> dans l’environnement du site, puis exécute la migration SQL du dépôt.</p>
      <p>Guide : <a href="https://github.com/biggsawab-sudo/monthree-ai-animator-public/blob/main/docs/SUPABASE-CLOUD-SAVE.md" style={link}>Configuration cloud</a></p>
    </section> : userEmail ? <section style={panel}>
      <p>Connecté : <strong>{userEmail}</strong></p>
      <button style={primary} disabled={busy} onClick={saveCloud}><Cloud size={16}/> Sauvegarder sur le cloud</button>
      <button style={secondary} disabled={busy} onClick={loadCloud}><Download size={16}/> Importer depuis le cloud</button>
      <button style={secondary} disabled={busy} onClick={async()=>{await supabase.auth.signOut();setMessage("Déconnecté.");}}><LogOut size={16}/> Se déconnecter</button>
    </section> : <section style={panel}>
      <h2>Connexion ou création de compte</h2>
      <label>E-mail<input style={field} type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label>
      <label>Mot de passe<input style={field} type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/></label>
      <button style={primary} disabled={busy||!email||password.length<6} onClick={()=>auth("signIn")}><LogIn size={16}/> Se connecter</button>
      <button style={secondary} disabled={busy||!email||password.length<6} onClick={()=>auth("signUp")}>Créer un compte</button>
      <small style={{color:"#a5a8b8"}}>Utilise un mot de passe d’au moins 6 caractères. La confirmation par e-mail peut être demandée selon les paramètres Supabase.</small>
    </section>}
    {message && <p role="status" style={{color:"#c7d2fe",marginTop:16}}>{message}</p>}
    <p style={{fontSize:13,color:"#85899a",marginTop:24}}>La sauvegarde cloud est manuelle pour le moment. Les pages du studio continuent à enregistrer localement aussi. Ne partage jamais de clé Supabase secrète.</p>
  </main>;
}

const wrap: React.CSSProperties = {maxWidth:760,margin:"0 auto",padding:28,color:"#f2f3f8"};
const panel: React.CSSProperties = {background:"#151722",border:"1px solid #2c3040",borderRadius:14,padding:20,display:"grid",gap:14,marginTop:18};
const field: React.CSSProperties = {width:"100%",display:"block",marginTop:6,background:"#0f1118",border:"1px solid #333748",borderRadius:8,padding:12,color:"#f2f3f8"};
const primary: React.CSSProperties = {display:"inline-flex",alignItems:"center",gap:8,background:"#916ce8",border:0,borderRadius:8,padding:"12px 16px",color:"white",cursor:"pointer"};
const secondary: React.CSSProperties = {display:"inline-flex",alignItems:"center",gap:8,background:"#242632",border:"1px solid #383b49",borderRadius:8,padding:"10px 14px",color:"#e4e4ec",cursor:"pointer"};
const link: React.CSSProperties = {display:"inline-flex",alignItems:"center",gap:8,color:"#b9a2ff",marginBottom:20};
