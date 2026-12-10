import {readPreferences} from "../lib/preferences";
import {direction,tr} from "../lib/localization";
import {LocalePicker} from "../components/locale-picker";
import type {Metadata} from "next";
import "@fontsource-variable/vazirmatn";
import "@kian/ui/styles.css";
import "./bootstrap.css";
import "./template.css";
import "@kian/player/styles.css";
import "./globals.css";
import {configuredHost,resolvePortal} from "../lib/white-label";
import {readSession} from "../lib/session";
import Header from "../components/header";
import Footer from "../components/footer";
import ScrollTop from "../components/scroll-top";
export async function generateMetadata():Promise<Metadata>{const p=configuredHost()?await resolvePortal():null;return {title:p?.title??"KIAN PLAY",description:p?.seoDescription??"Kian media portal"};}
export default async function Layout({children}:{children:React.ReactNode}){const [s,p,brand]=await Promise.all([readSession(),readPreferences(),configuredHost()?resolvePortal():Promise.resolve(null)]);return <html lang={p.locale} dir={direction(p.locale)}><body data-kian-product="media" data-kian-theme="dark" className="home-4" style={brand?{backgroundColor:brand.theme.background,color:brand.theme.foreground}:undefined}><a className="kian-skip" href="#media-main">{tr(p.locale,"رفتن به محتوای اصلی","Skip to main content","انتقل إلى المحتوى الرئيسي")}</a><Header account={s?.displayName} locale={p.locale} brand={brand?.title}/><div className="container"><LocalePicker value={p} sampleUtc={new Date().toISOString()}/></div><main id="media-main" tabIndex={-1} className="main" lang="fa-IR" dir="rtl">{children}</main><Footer locale={p.locale} brand={brand?.title}/><ScrollTop/></body></html>}
