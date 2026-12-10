import Link from "next/link";
import {notFound} from "next/navigation";
import {requireScope,guid} from "../../../../../lib/session";
import {channel} from "../../../../../lib/live";
import {recordings} from "../../../../../lib/replay";
import {readPreferences} from "../../../../../lib/preferences";
import {tr,direction,formatDate} from "../../../../../lib/localization";
import {ReplayPlayer} from "../../../../../components/replay-player";
export default async function Page({params,searchParams}:{params:Promise<{id:string;recording:string}>;searchParams:Promise<{page?:string}>}){const s=await requireScope(),{id,recording}=await params,p=await readPreferences(),n=Number((await searchParams).page??1),page=Number.isInteger(n)&&n>=1&&n<=1000?n:1;if(!guid(recording))notFound();const c=await channel(s,id,page),items=await recordings(s,id,page),item=items?.find(x=>x.id===recording);if(!item)notFound();const t=(f:string,e:string,a:string)=>tr(p.locale,f,e,a);return <section className="container kian-message" lang={p.locale} dir={direction(p.locale)}><Link href={"/live/"+id+"?page="+page}>{t("بازگشت به شبکه","Back to channel","العودة إلى القناة")}</Link><h1>{c.title} · {t("بازپخش آرشیوی","Archive replay","إعادة الأرشيف")}</h1><p>{formatDate(item.startedUtc,p)} — {formatDate(item.endedUtc,p)}</p><p>{t("این یک قطعه ضبط‌شده است، نه نسخه کامل برنامه.","This is a recorded excerpt, not a complete programme.","هذا مقطع مسجل وليس البرنامج الكامل.")}</p><ReplayPlayer key={s.tenant+s.center+recording} tenant={s.tenant} center={s.center} channel={id} recording={recording} page={page} locale={p.locale}/><Link className="kian-small" href={"/live/"+id+"?page="+page}>{t("بازگشت به پخش زنده","Return to live channel","العودة إلى البث المباشر")}</Link></section>}
