import "server-only";
import {createHmac,timingSafeEqual} from "node:crypto";
import {guid,type Session} from "./session";
import {account} from "./playback";
type Grant={tenant:string;center:string;channel:string;recording:string;kind:"Audio"|"Video";account:string;expires:number};
function mac(v:string){const key=process.env.KIAN_MEDIA_SESSION_KEY;if(!key||!/^[a-f0-9]{64}$/i.test(key))throw Error("Replay configuration");return createHmac("sha256",Buffer.from(key,"hex")).update("replay-v1:"+v).digest("base64url")}
export function sealReplay(g:Grant){const v=Buffer.from(JSON.stringify(g)).toString("base64url");return v+"."+mac(v)}
export function openReplay(raw:unknown,s:Session):Grant|null{try{if(typeof raw!=="string"||raw.length>2048)return null;const [v,m,...rest]=raw.split(".");if(!v||!m||rest.length)return null;const a=Buffer.from(m),b=Buffer.from(mac(v));if(a.length!==b.length||!timingSafeEqual(a,b))return null;const g=JSON.parse(Buffer.from(v,"base64url").toString("utf8")) as Grant;return [g.tenant,g.center,g.channel,g.recording].every(guid)&&g.tenant===s.tenant&&g.center===s.center&&g.account===account(s)&&(g.kind==="Audio"||g.kind==="Video")&&Number.isFinite(g.expires)&&g.expires>Date.now()?g:null}catch{return null}}
