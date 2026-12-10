import "server-only";
import {api,requireScope} from "./session";
import {channel} from "./live";
import {parseReplay} from "./replay-validation";
import {redirect} from "next/navigation";
type Scope=Awaited<ReturnType<typeof requireScope>>;
export const replayPath=(tenant:string,channel:string)=>"/tenants/"+tenant+"/streaming/channels/"+channel+"/audience/recordings";
export async function recordings(s:Scope,id:string,page:number){if(process.env.KIAN_REPLAY_ENABLED!=="true")return null;const c=await channel(s,id,page);if(!c.catchupEnabled||c.dvrSeconds<60)return null;const r=await api(replayPath(s.tenant,id),"GET",undefined,s.session.access);if(r.status===401)redirect("/renew");if(!r.ok)return null;return parseReplay(await r.json(),c.mediaKind,Date.now())}
