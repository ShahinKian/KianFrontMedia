import Link from "next/link";
import {Film,Headphones} from "lucide-react";
import {requireScope} from "../../../lib/session";
import {detail} from "../../../lib/catalog";
export default async function Page({params}:{params:Promise<{id:string}>}){const s=await requireScope();const {id}=await params;const d=await detail(s,id);return <section className="container kian-message kian-detail"><div className="kian-poster">{d.mediaKind==="Audio"?<Headphones size={80}/>:<Film size={80}/>}</div><div><h1>{d.title}</h1><p>{d.kind} · {d.language}{d.durationMilliseconds!==null?" · "+Math.round(d.durationMilliseconds/60000)+" دقیقه":""}</p><p>{d.description}</p><p>پخش امن در مرحله اتصال پخش‌کننده فعال می‌شود.</p><Link className="theme-btn" href="/browse">بازگشت به کتابخانه</Link></div></section>}
