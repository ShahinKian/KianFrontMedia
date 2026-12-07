import Link from "next/link";
import {Film,Headphones} from "lucide-react";
import {requireScope} from "../../../lib/session";
import {playlists} from "../../../lib/personal";
import {SaveItem,AppendPlaylist} from "../../../components/personal-forms";
import {SessionPlayer} from "../../../components/session-player";
import {detail} from "../../../lib/catalog";
export default async function Page({params}:{params:Promise<{id:string}>}){const s=await requireScope();const {id}=await params;const [d,p]=await Promise.all([detail(s,id),playlists(s,1)]);return <section className="container kian-message kian-detail"><div className="kian-poster">{d.mediaKind==="Audio"?<Headphones size={80}/>:<Film size={80}/>}</div><div><h1>{d.title}</h1><p>{d.kind} · {d.language}{d.durationMilliseconds!==null?" · "+Math.round(d.durationMilliseconds/60000)+" دقیقه":""}</p><p>{d.description}</p><div className="kian-pagination"><SaveItem id={d.id} kind="favorites"/><SaveItem id={d.id} kind="watchlist"/></div><AppendPlaylist id={d.id} items={p.items}/><Link href="/playlists">مدیریت فهرست‌ها</Link>{["Series","Season","Collection"].includes(d.structure)&&<Link className="kian-small" href={"/series/"+d.id}>فصل‌ها و قسمت‌ها</Link>}{(d.mediaKind==="Audio"||d.mediaKind==="Video")&&<SessionPlayer key={s.tenant+s.center+d.id} content={d.id} tenant={s.tenant} center={s.center}/> }<Link className="theme-btn" href="/browse">بازگشت به کتابخانه</Link></div></section>}
