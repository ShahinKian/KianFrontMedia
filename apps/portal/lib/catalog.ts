import "server-only";
import {redirect,notFound} from "next/navigation";
import {api,guid,type Session} from "./session";
import {audienceAccess,type AudienceAccess} from "./playback-protection";
import type {MediaCard,Discovery} from "../components/discovery";
type Scope={session:Session;tenant:string;center:string};
export type Detail=MediaCard&{description:string;access:AudienceAccess};
export type Category={id:string;name:string;slug:string};
export type Result<T>={items:T[];hasMore:boolean};
function card(x:unknown):x is MediaCard{if(!x||typeof x!=="object")return false;const a=x as Record<string,unknown>;return guid(a.id)&&typeof a.title==="string"&&typeof a.kind==="string"&&typeof a.structure==="string"&&typeof a.mediaKind==="string"&&typeof a.language==="string"&&(a.durationMilliseconds===null||(typeof a.durationMilliseconds==="number"&&Number.isSafeInteger(a.durationMilliseconds)&&a.durationMilliseconds>=0))}
async function read(s:Scope,path:string,detail=false){if(!guid(s.tenant)||!guid(s.center))throw Error("Invalid scope");const r=await api("/tenants/"+s.tenant+"/library/centers/"+s.center+"/on-demand"+path,"GET",undefined,s.session.access);if(r.status===401)redirect("/renew");if(r.status===404&&detail)notFound();if(r.status===403||r.status===404)redirect("/centers");if(!r.ok)throw Error("Catalog unavailable");return await r.json()}
export async function discovery(s:Scope):Promise<Discovery>{const d=await read(s,"/discovery/home?limit=12");if(!d||!["featured","recent","popular","audio","video"].every(k=>Array.isArray(d[k])&&d[k].every(card)))throw Error("Invalid discovery");return {featured:d.featured,recent:d.recent,popular:d.popular,audio:d.audio,video:d.video}}
export async function browse(s:Scope,kind:string,q:string,page:number,category:string):Promise<Result<MediaCard>>{const params=new URLSearchParams({page:String(page),size:"24"});if(!category){if(kind==="Audio"||kind==="Video")params.set("mediaKind",kind);if(q)params.set("q",q)}const d=await read(s,(category?"/discovery/categories/"+category+"/contents":"")+"?"+params);if(!d||typeof d.hasMore!=="boolean"||!Array.isArray(d.items)||!d.items.every(card))throw Error("Invalid catalog");return {items:d.items,hasMore:d.hasMore}}
export async function categories(s:Scope,page:number):Promise<Result<Category>>{const d=await read(s,"/discovery/categories?page="+page+"&size=50");if(!d||typeof d.hasMore!=="boolean"||!Array.isArray(d.items)||!d.items.every((x:any)=>x&&guid(x.id)&&typeof x.name==="string"&&typeof x.slug==="string"))throw Error("Invalid categories");return {items:d.items,hasMore:d.hasMore}}
export async function detail(s:Scope,id:string):Promise<Detail>{if(!guid(id))notFound();const d=await read(s,"/"+id,true);if(!card(d)||typeof (d as Detail).description!=="string")throw Error("Invalid detail");return {...d,description:(d as Detail).description,access:audienceAccess((d as Detail).access)}}
