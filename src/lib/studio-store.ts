export type Character = {id:string; name:string; description:string; visualPrompt:string; createdAt:string};
export type Scene = {id:string; name:string; location:string; mood:string; prompt:string; createdAt:string};
export type Project = {id:string; title:string; prompt:string; style:string; duration:string; ratio:string; createdAt:string};
const keys = {characters:"monthree.characters.v1", scenes:"monthree.scenes.v1", projects:"monthree.projects.v1"};
function read<T>(key:string):T[]{if(typeof window==="undefined")return [];try{const v=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(v)?v:[]}catch{return []}}
function write<T>(key:string,v:T[]){if(typeof window!=="undefined")localStorage.setItem(key,JSON.stringify(v))}
export const getCharacters=()=>read<Character>(keys.characters);
export const saveCharacters=(v:Character[])=>write(keys.characters,v);
export const getScenes=()=>read<Scene>(keys.scenes);
export const saveScenes=(v:Scene[])=>write(keys.scenes,v);
export const getProjects=()=>read<Project>(keys.projects);
export const saveProjects=(v:Project[])=>write(keys.projects,v);
export const newId=()=>typeof crypto!=="undefined"&&"randomUUID"in crypto?crypto.randomUUID():String(Date.now())+Math.random().toString(36).slice(2);
