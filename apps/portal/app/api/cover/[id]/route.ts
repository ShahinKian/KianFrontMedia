import {api,guid,readSession} from "../../../../lib/session";
import {detail} from "../../../../lib/catalog";
import {trustedCoverUrl} from "../../../../lib/tenant-policy";
const headers={"Cache-Control":"private, no-store","Referrer-Policy":"no-referrer","X-Content-Type-Options":"nosniff"};
export async function GET(request:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;const s=await readSession();
 if(!s?.tenant||!s.center||!guid(id)||request.headers.get("sec-fetch-site")==="cross-site")return new Response(null,{status:404,headers});
 try{await detail({session:s,tenant:s.tenant,center:s.center},id);
 const r=await api("/tenants/"+s.tenant+"/media-assets/contents/"+id+"/cover/","GET",undefined,s.access);
 if(!r.ok)return new Response(null,{status:404,headers});
 const x=await r.json();const url=trustedCoverUrl(x?.url,process.env.KIAN_COVER_HOSTS??"");
 if(!url||!["Custom","Waveform","Thumbnail"].includes(x.source)||!Number.isInteger(x.expiresInSeconds)||x.expiresInSeconds<1||x.expiresInSeconds>120)return new Response(null,{status:404,headers});
 return new Response(null,{status:302,headers:{...headers,Location:url}});
 }catch{return new Response(null,{status:404,headers})}
}
