import "server-only";
import {createHmac,timingSafeEqual} from "node:crypto";
import {guid,type Session} from "./session";
import {account} from "./playback";
export type LiveLease={tenant:string;center:string;channel:string;id:string;account:string;expires:number;kind?:"audio"|"video";allowAds?:boolean};
function mac(v:string){const key=process.env.KIAN_MEDIA_SESSION_KEY;if(!key||!/^[a-f0-9]{64}$/i.test(key))throw Error("Live configuration");return createHmac("sha256",Buffer.from(key,"hex")).update("live-v1:"+v).digest("base64url")}
export function sealLive(l:LiveLease){const v=Buffer.from(JSON.stringify(l)).toString("base64url");return v+"."+mac(v)}
export function openLive(raw:unknown,s:Session):LiveLease|null{try{if(typeof raw!=="string"||raw.length>2048)return null;const [v,m,...extra]=raw.split(".");if(!v||!m||extra.length)return null;const a=Buffer.from(m),b=Buffer.from(mac(v));if(a.length!==b.length||!timingSafeEqual(a,b))return null;const l=JSON.parse(Buffer.from(v,"base64url").toString("utf8")) as LiveLease;return [l.tenant,l.center,l.channel,l.id].every(guid)&&l.tenant===s.tenant&&l.center===s.center&&l.account===account(s)&&Number.isFinite(l.expires)&&l.expires>Date.now()&&(l.kind===undefined||l.kind==="audio"||l.kind==="video")&&(l.allowAds===undefined||typeof l.allowAds==="boolean")?l:null}catch{return null}}
export const livePath=(l:LiveLease)=>"/tenants/"+l.tenant+"/streaming/channels/"+l.channel+"/audience/sessions/"+l.id;
