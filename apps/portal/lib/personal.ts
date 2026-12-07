import "server-only";
import {redirect,notFound} from "next/navigation";
import {api,guid,type Session} from "./session";
import type {MediaCard} from "../components/discovery";
export type Scope={session:Session;tenant:string;center:string};
export type SavedKind="favorites"|"watchlist";
export type HistoryItem={contentId:string;assetId:string;title:string;mediaKind:string;positionSeconds:number;durationSeconds:number;completed:boolean};
export type Playlist={id:string;title:string;rowVersion:string};
export type PlaylistDetail=Playlist&{items:{contentId:string;position:number;available:boolean;title:string|null}[]};
export type Structure={id:string;title:string;structure:string;mediaKind:string};
export type Page<T>={items:T[];hasMore:boolean};
export function pageNumber(v:unknown){const n=Number(v??1);return Number.isInteger(n)&&n>=1&&n<=1000?n:1}
export function prefix(s:Scope){if(!guid(s.tenant)||!guid(s.center))throw Error("Invalid scope");return "/tenants/"+s.tenant+"/library/centers/"+s.center}
async function read(s:Scope,path:string,missing=false){const r=await api((path.startsWith("/me/history?")||path.startsWith("/me/continue?")?"/tenants/"+s.tenant+"/playback/centers/"+s.center:prefix(s))+path,"GET",undefined,s.session.access);if(r.status===401)redirect("/renew");if(r.status===404&&missing)notFound();if(!r.ok)throw Error("Personal library unavailable");return await r.json()}
function list<T>(d:any,valid:(x:any)=>boolean):Page<T>{if(!d||typeof d.hasMore!=="boolean"||!Array.isArray(d.items)||!d.items.every(valid))throw Error("Invalid list");return {items:d.items,hasMore:d.hasMore}}
export async function saved(s:Scope,kind:SavedKind,page:number){return list<MediaCard>(await read(s,"/me/library/"+kind+"?page="+page+"&size=24"),x=>x&&guid(x.id)&&typeof x.title==="string"&&typeof x.kind==="string"&&typeof x.mediaKind==="string"&&(x.durationMilliseconds===null||Number.isSafeInteger(x.durationMilliseconds)))}
export async function history(s:Scope,kind:"history"|"continue",page:number){return list<HistoryItem>(await read(s,"/me/"+kind+"?page="+page+"&size=24"),x=>x&&guid(x.contentId)&&guid(x.assetId)&&typeof x.title==="string"&&Number.isFinite(x.positionSeconds)&&Number.isFinite(x.durationSeconds)&&x.durationSeconds>0&&typeof x.completed==="boolean")}
export async function playlists(s:Scope,page:number){return list<Playlist>(await read(s,"/me/playlists/?page="+page+"&size=24"),x=>x&&guid(x.id)&&typeof x.title==="string"&&typeof x.rowVersion==="string")}
export async function playlist(s:Scope,id:string):Promise<PlaylistDetail>{if(!guid(id))notFound();const d=await read(s,"/me/playlists/"+id,true);if(!d||d.id!==id||typeof d.title!=="string"||typeof d.rowVersion!=="string"||!Array.isArray(d.items)||!d.items.every((x:any)=>x&&guid(x.contentId)&&Number.isInteger(x.position)&&typeof x.available==="boolean"&&(x.title===null||typeof x.title==="string")))throw Error("Invalid playlist");return d}
export async function structures(s:Scope,page:number,kind:string){return list<Structure>(await read(s,"/on-demand/structures/?page="+page+"&size=24"+(["Series","Season","Collection"].includes(kind)?"&structure="+kind:"")),structure)}
function structure(x:any){return x&&guid(x.id)&&typeof x.title==="string"&&typeof x.structure==="string"&&typeof x.mediaKind==="string"}
export async function children(s:Scope,id:string,page:number):Promise<Page<Structure>&{parent:{id:string;title:string;structure:string}}>{if(!guid(id))notFound();const d=await read(s,"/on-demand/structures/"+id+"/children?page="+page+"&size=50",true);if(!d?.parent||d.parent.id!==id||typeof d.parent.title!=="string"||typeof d.parent.structure!=="string")throw Error("Invalid parent");return {...list<Structure>(d,structure),parent:d.parent}}
