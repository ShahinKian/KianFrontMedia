import {readPreferences} from "../../lib/preferences";
import {tr,direction} from "../../lib/localization";
import Link from "next/link";
import {requireScope} from "../../lib/session";
import {playlists,pageNumber} from "../../lib/personal";
import {CreatePlaylist} from "../../components/personal-forms";
export default async function Page({searchParams}:{searchParams:Promise<{page?:string}>}){const pref=await readPreferences();const t=(fa:string,en:string,ar:string)=>tr(pref.locale,fa,en,ar);const s=await requireScope(),page=pageNumber((await searchParams).page),d=await playlists(s,page);return <section lang={pref.locale} dir={direction(pref.locale)} className="container kian-message"><h1>{t("فهرست‌های پخش من","My playlists","قوائم التشغيل")}</h1><div className="kian-choice-grid">{d.items.map(x=><Link className="kian-choice" key={x.id} href={"/playlists/"+x.id}>{x.title}</Link>)}</div>{!d.items.length&&<p>{t("موردی برای نمایش نیست.","Nothing to display.","لا توجد عناصر.")}</p>}<nav className="kian-pagination">{page>1&&<Link href={"?page="+(page-1)}>{t("قبلی","Previous","السابق")}</Link>}{d.hasMore&&page<1000&&<Link href={"?page="+(page+1)}>{t("بعدی","Next","التالي")}</Link>}</nav><CreatePlaylist/></section>}
