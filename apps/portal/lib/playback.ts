import "server-only";
import {createHmac,timingSafeEqual} from "node:crypto";
import {guid,readSession,api,type Session} from "./session";
export type Lease={tenant:string;center:string;content:string;asset:string;id:string;duration:number;kind:"audio"|"video";expires:number;account:string};
function signature(value:string){const key=process.env.KIAN_MEDIA_SESSION_KEY;if(!key||!/^[a-f0-9]{64}$/i.test(key))throw Error("Playback configuration");return createHmac("sha256",Buffer.from(key,"hex")).update("playback-v1:"+value).digest("base64url")}
export function seal(lease:Lease){const value=Buffer.from(JSON.stringify(lease)).toString("base64url");return value+"."+signature(value)}
export function openLease(raw:string,s:Session):Lease|null{try{if(raw.length>2048)return null;const [value,mac,...rest]=raw.split(".");if(rest.length||!value||!mac)return null;const a=Buffer.from(mac),b=Buffer.from(signature(value));if(a.length!==b.length||!timingSafeEqual(a,b))return null;const l=JSON.parse(Buffer.from(value,"base64url").toString("utf8")) as Lease;if(![l.tenant,l.center,l.content,l.asset,l.id].every(guid)||l.tenant!==s.tenant||l.center!==s.center||l.account!==account(s)||l.expires<Date.now()||!Number.isInteger(l.duration)||l.duration<1||l.duration>86400||!["audio","video"].includes(l.kind))return null;return l}catch{return null}}
export function account(s:Session){return signature(s.refresh)}
export function sameOrigin(request:Request){const origin=request.headers.get("origin");const expected=process.env.KIAN_PORTAL_ORIGIN;try{return !!origin&&!!expected&&new URL(expected).origin===origin&&request.headers.get("sec-fetch-site")!=="cross-site"}catch{return false}}
export const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"private, no-store","Referrer-Policy":"no-referrer"}});
export async function boundedJson(request:Request){if(!request.headers.get("content-type")?.startsWith("application/json"))throw Error("Invalid body");const reader=request.body?.getReader();if(!reader)throw Error("Missing body");const chunks:Uint8Array[]=[];let size=0;try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>4096){await reader.cancel();throw Error("Body too large")}chunks.push(value)}return JSON.parse(Buffer.concat(chunks).toString("utf8"))}finally{reader.releaseLock()}}
export async function scoped(){const s=await readSession();return s?.tenant&&s.center?s:null}
export const sessionPath=(l:Lease)=>"/tenants/"+l.tenant+"/playback/sessions/"+l.id;
export async function end(s:Session,l:Lease){try{await api(sessionPath(l),"DELETE",undefined,s.access)}catch{}}
