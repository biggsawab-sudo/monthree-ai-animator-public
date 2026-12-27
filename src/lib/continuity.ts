import type { Character, Scene } from "@/lib/studio-store";

export type StoryboardShot = {
  id: string;
  title: string;
  action: string;
  characterIds: string[];
  sceneId: string;
  camera: string;
  dialogue: string;
  duration: number;
};

/** Builds a reusable generation prompt that reinforces character and set identity across shots. */
export function buildContinuityPrompt(shots: StoryboardShot[], characters: Character[], scenes: Scene[]) {
  const selectedCharacters = [...new Set(shots.flatMap(s => s.characterIds))]
    .map(id => characters.find(c => c.id === id)).filter((c): c is Character => Boolean(c));
  const selectedScenes = [...new Set(shots.map(s => s.sceneId).filter(Boolean))]
    .map(id => scenes.find(s => s.id === id)).filter((s): s is Scene => Boolean(s));
  const characterNotes = selectedCharacters.length
    ? selectedCharacters.map(c => `- ${c.name}: ${c.description}. Apparence de référence à respecter : ${c.visualPrompt}. Ne pas changer visage, silhouette, vêtements, couleurs ou proportions entre les plans.`).join("\\n")
    : "- Aucun personnage lié : ajoute des fiches dans la bibliothèque Personnages puis sélectionne-les dans les plans.";
  const sceneNotes = selectedScenes.length
    ? selectedScenes.map(s => `- ${s.name} (${s.location}, ambiance ${s.mood}) : ${s.prompt}. Conserver les éléments du décor, la palette et la lumière.`).join("\\n")
    : "- Aucun décor lié : crée un décor dans la bibliothèque Décors & scènes et sélectionne-le.";
  const planNotes = shots.map((s, i) => {
    const names = s.characterIds.map(id => characters.find(c => c.id === id)?.name).filter(Boolean).join(", ") || "personnages à définir";
    const scene = scenes.find(x => x.id === s.sceneId);
    return `PLAN ${i + 1} — ${s.title} (${s.duration}s)\\nPersonnages : ${names}\\nDécor : ${scene?.name || "à définir"}\\nAction : ${s.action || "à préciser"}\\nCaméra : ${s.camera || "à préciser"}\\nDialogue : ${s.dialogue || "aucun"}`;
  }).join("\\n\\n");
  return `PROJET D'ANIMATION — CONTINUITÉ VISUELLE STRICTE\\nStyle global : animation cohérente, détails nets, mouvements naturels, éclairage cinématographique. Garder le même style de rendu sur tous les plans.\\n\\nFICHES PERSONNAGES\\n${characterNotes}\\n\\nDÉCORS DE RÉFÉRENCE\\n${sceneNotes}\\n\\nSTORYBOARD\\n${planNotes}\\n\\nRÈGLES DE CONTINUITÉ : ne pas réinventer les personnages entre les plans. Respecter les descriptions de référence, les costumes, les couleurs, l'échelle et les décors. Maintenir la logique des positions, de l'éclairage et du style. Ne pas ajouter de personnages ni de texte non demandé.`;
}
