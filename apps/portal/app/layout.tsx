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
export default async function Layout({children}:{children:React.ReactNode}){const s=await readSession();return <html lang="fa" dir="rtl"><body className="home-4"><Header account={s?.displayName}/><main className="main">{children}</main><Footer/><ScrollTop/></body></html>}
