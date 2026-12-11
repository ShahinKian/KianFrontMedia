import "server-only";
import {createHmac,timingSafeEqual} from "node:crypto";
import {guid,type Session} from "./session";
import {account} from "./playback";
import {validIds} from "./aggregate-validation";
export type AggregateGrant={tenant:string;center:string;channel:string;ids:string[];kind:"Audio"|"Video";account:string;expires:number;digest:string};
function mac(v:string){const key=process.env.KIAN_MEDIA_SESSION_KEY;if(!key||!/^[a-f0-9]{64}$/i.test(key))throw Error("Aggregate configuration");return createHmac("sha256",Buffer.from(key,"hex")).update("aggregate-v1:"+v).digest("base64url")}
export function sealAggregate(g:AggregateGrant){const v=Buffer.from(JSON.stringify(g)).toString("base64url");return v+"."+mac(v)}
export function openAggregate(raw:string,s:Session):AggregateGrant|null{try{if(raw.length>2048)return null;const [v,m,...rest]=raw.split(".");if(!v||!m||rest.length)return null;const a=Buffer.from(m),b=Buffer.from(mac(v));if(a.length!==b.length||!timingSafeEqual(a,b))return null;const g=JSON.parse(Buffer.from(v,"base64url").toString("utf8")) as AggregateGrant;return [g.tenant,g.center,g.channel].every(guid)&&validIds(g.ids)&&g.tenant===s.tenant&&g.center===s.center&&g.account===account(s)&&(g.kind==="Audio"||g.kind==="Video")&&Number.isFinite(g.expires)&&g.expires>Date.now()&&/^[a-f0-9]{64}$/.test(g.digest)?g:null}catch{return null}}
export const aggregatePath=(g:{tenant:string;channel:string})=>"/tenants/"+g.tenant+"/streaming/channels/"+g.channel+"/audience/dvr";
