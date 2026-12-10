import {readPreferences} from "../lib/preferences";
import {direction} from "../lib/localization";
import {LocalePicker} from "../components/locale-picker";
import type {Metadata} from "next";
import "@fontsource-variable/vazirmatn";
import "./bootstrap.css";
import "./template.css";
import "@kian/player/styles.css";
import "./globals.css";
import {readSession} from "../lib/session";
import Header from "../components/header";
import Footer from "../components/footer";
import ScrollTop from "../components/scroll-top";
export const metadata:Metadata={title:"KIAN PLAY | رسانه",description:"پورتال اختصاصی صوت و تصویر"};
export default async function Layout({children}:{children:React.ReactNode}){const [s,p]=await Promise.all([readSession(),readPreferences()]);return <html lang={p.locale} dir={direction(p.locale)}><body className="home-4"><Header account={s?.displayName} locale={p.locale}/><div className="container"><LocalePicker value={p} sampleUtc={new Date().toISOString()}/></div><main className="main" lang="fa-IR" dir="rtl">{children}</main><Footer locale={p.locale}/><ScrollTop/></body></html>}
