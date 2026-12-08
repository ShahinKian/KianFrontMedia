import Link from "next/link";
import {SlideForm,MovieShelf} from "../components/discovery";
import {readSession} from "../lib/session";
import {discovery} from "../lib/catalog";
import {configuredHost,resolvePortal} from "../lib/white-label";
export default async function Page(){
 const s=await readSession();
 if(configuredHost()){
 const p=await resolvePortal();
 if(!p)return <section className="container kian-message"><h2>پورتال در دسترس نیست</h2><p>تنظیمات دامنه و انتشار صفحه اصلی را بررسی کنید.</p></section>;
 const scoped=s?.tenant===p.tenantId&&!!s.center;
 const d=scoped&&s?.center&&p.page.layout.some(b=>b.type==="Catalog")?await discovery({session:s,tenant:p.tenantId,center:s.center}):null;
 return <section className="container" style={{background:p.theme.background,color:p.theme.foreground,padding:24,borderRadius:16}}><h1>{p.title}</h1>{p.page.layout.map((b,i)=><section key={i} style={{padding:20,marginBlock:12,border:"1px solid "+(p.theme.secondary??"#64748b"),borderRadius:12}}><h2>{b.title??(b.type==="Catalog"?"محتوا":b.type==="Live"?"پخش زنده":"")}</h2>{b.text&&<p style={{whiteSpace:"pre-wrap"}}>{b.text}</p>}{b.type==="Catalog"&&(d?<MovieShelf title={b.title??"تازه‌ترین محتوا"} items={d.recent}/>:<p>برای مشاهده محتوا با حساب همین مشتری وارد شوید.</p>)}{b.type==="Live"&&<p>نمایش کانال‌های زنده در این قالب هنوز فعال نیست.</p>}</section>)}</section>;
 }
 if(!s?.tenant||!s.center)return <><SlideForm items={[]}/><section className="container kian-message"><h2>مرکز رسانه شما</h2><p>برای مشاهده محتوای مجاز، مرکز رسانه را انتخاب کنید.</p><Link className="theme-btn" href={s?"/centers":"/login"}>{s?"انتخاب مرکز":"ورود"}</Link></section></>;
 const d=await discovery({session:s,tenant:s.tenant,center:s.center});return <><SlideForm items={d.featured.length?d.featured:d.recent}/><MovieShelf title="تازه‌ترین محتوا" items={d.recent}/><MovieShelf title="محبوب‌ترین محتوا" items={d.popular}/><MovieShelf title="فیلم و سریال" kind="Video" items={d.video}/><MovieShelf title="صوت و پادکست" kind="Audio" items={d.audio}/></>
}
