import {readPreferences} from "../../../lib/preferences";
import {tr,direction} from "../../../lib/localization";
import Link from "next/link";
import {requireScope} from "../../../lib/session";
import {playlist} from "../../../lib/personal";
import {EditPlaylist} from "../../../components/personal-forms";
export default async function Page({params}:{params:Promise<{id:string}>}){const pref=await readPreferences();const t=(fa:string,en:string,ar:string)=>tr(pref.locale,fa,en,ar);const s=await requireScope(),d=await playlist(s,(await params).id);return <section lang={pref.locale} dir={direction(pref.locale)} className="container kian-message"><Link href="/playlists">{t("بازگشت به فهرست‌ها","Back to playlists","العودة إلى القوائم")}</Link><h1>{d.title}</h1><ol>{d.items.map(x=><li key={x.contentId}>{x.available?<Link href={"/content/"+x.contentId}>{x.title}</Link>:<>محتوا در دسترس نیست <small dir="ltr">{x.contentId}</small></>}</li>)}</ol><EditPlaylist item={d} key={d.id+d.rowVersion}/></section>}
