import Link from "next/link";
import {SlideForm,MovieShelf} from "../components/discovery";
import {readSession} from "../lib/session";
import {discovery} from "../lib/catalog";
export default async function Page(){const s=await readSession();if(!s?.tenant||!s.center)return <><SlideForm items={[]}/><section className="container kian-message"><h2>مرکز رسانه شما</h2><p>برای مشاهده محتوای مجاز، مرکز رسانه را انتخاب کنید.</p><Link className="theme-btn" href={s?"/centers":"/login"}>{s?"انتخاب مرکز":"ورود"}</Link></section></>;const d=await discovery({session:s,tenant:s.tenant,center:s.center});return <><SlideForm items={d.featured.length?d.featured:d.recent}/><MovieShelf title="تازه‌ترین محتوا" items={d.recent}/><MovieShelf title="محبوب‌ترین محتوا" items={d.popular}/><MovieShelf title="فیلم و سریال" kind="Video" items={d.video}/><MovieShelf title="صوت و پادکست" kind="Audio" items={d.audio}/></>}
