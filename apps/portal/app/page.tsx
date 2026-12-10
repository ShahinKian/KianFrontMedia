import Link from "next/link";
import {SlideForm,MovieShelf,DiscoveryHub} from "../components/discovery";
import {history} from "../lib/personal";
import {readPreferences} from "../lib/preferences";
import {tr,direction} from "../lib/localization";
import {readSession} from "../lib/session";
import {discovery} from "../lib/catalog";
import {configuredHost,resolvePortal} from "../lib/white-label";
export default async function Page(){
 const [s,pref]=await Promise.all([readSession(),readPreferences()]);const t=(fa:string,en:string,ar:string)=>tr(pref.locale,fa,en,ar);
 if(configuredHost()){
 const p=await resolvePortal();
 if(!p)return <section className="container kian-message"><h2>پورتال در دسترس نیست</h2><p>تنظیمات دامنه و انتشار صفحه اصلی را بررسی کنید.</p></section>;
 const scoped=s?.tenant===p.tenantId&&!!s.center;
 const d=scoped&&s?.center&&p.page.layout.some(b=>b.type==="Catalog")?await discovery({session:s,tenant:p.tenantId,center:s.center}):null;
 return <section className="container" style={{background:p.theme.background,color:p.theme.foreground,padding:24,borderRadius:16}}><h1>{p.title}</h1>{p.page.layout.map((b,i)=><section key={i} style={{padding:20,marginBlock:12,border:"1px solid "+(p.theme.secondary??"#64748b"),borderRadius:12}}><h2>{b.title??(b.type==="Catalog"?"محتوا":b.type==="Live"?"پخش زنده":"")}</h2>{b.text&&<p style={{whiteSpace:"pre-wrap"}}>{b.text}</p>}{b.type==="Catalog"&&(d?<MovieShelf locale={pref.locale} title={b.title??t("تازه‌ترین محتوا","Latest","الأحدث")} items={d.recent}/>:<p>برای مشاهده محتوا با حساب همین مشتری وارد شوید.</p>)}{b.type==="Live"&&<Link className="theme-btn" href={scoped?"/live":"/login"}>{t("شبکه‌های زنده","Live channels","القنوات المباشرة")}</Link>}</section>)}</section>;
 }
 if(!s?.tenant||!s.center)return <><SlideForm locale={pref.locale} items={[]}/><section className="container kian-message"><h2>مرکز رسانه شما</h2><p>برای مشاهده محتوای مجاز، مرکز رسانه را انتخاب کنید.</p><Link className="theme-btn" href={s?"/centers":"/login"}>{s?"انتخاب مرکز":"ورود"}</Link></section></>;
 const scope={session:s,tenant:s.tenant,center:s.center};
 const d=await discovery(scope);
 const resume=await history(scope,"continue",1).catch(()=>null);
 return <><SlideForm locale={pref.locale} items={d.featured.length?d.featured:d.recent}/><DiscoveryHub locale={pref.locale}/><section className="container kian-resume" lang={pref.locale} dir={direction(pref.locale)}><div className="site-heading-inline"><h2>{t("ادامه تماشا و شنیدن","Continue watching & listening","متابعة المشاهدة والاستماع")}</h2><Link href="/library?kind=continue">{t("کتابخانه من","My library","مكتبتي")}</Link></div>{resume===null?<p>{t("تاریخچه دریافت نشد.","History unavailable.","السجل غير متاح.")}</p>:resume.items.length?<div className="kian-resume-grid">{resume.items.slice(0,8).map((x,i)=><Link className="kian-resume-card" key={x.contentId+x.assetId+i} href={"/content/"+x.contentId}><strong>{x.title}</strong><progress aria-label={t("پیشرفت پخش","Playback progress","تقدم التشغيل")} value={Math.max(0,Math.min(x.positionSeconds,x.durationSeconds))} max={x.durationSeconds}/><small>{Math.round(Math.max(0,Math.min(x.positionSeconds/x.durationSeconds,1))*100).toLocaleString(pref.locale)}%</small></Link>)}</div>:<p>{t("هنوز محتوای نیمه‌تمام ندارید.","No unfinished content.","لا يوجد محتوى غير مكتمل.")}</p>}</section><MovieShelf locale={pref.locale} title={t("تازه‌ترین محتوا","Latest releases","أحدث الإصدارات")} items={d.recent}/><MovieShelf locale={pref.locale} title={t("محبوب‌ترین محتوا","Popular","الأكثر شعبية")} items={d.popular}/><MovieShelf locale={pref.locale} title={t("فیلم و سریال","Movies & series","الأفلام والمسلسلات")} kind="Video" items={d.video}/><MovieShelf locale={pref.locale} title={t("صوت و پادکست","Audio & podcasts","الصوت والبودكاست")} kind="Audio" items={d.audio}/></>
}
