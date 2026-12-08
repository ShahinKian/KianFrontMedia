import "server-only";
import {cache} from "react";
import {api,guid} from "./session";
type Block={type:"Hero"|"Catalog"|"Live"|"Text"|"Banner";title?:string;text?:string};
export type WhiteLabel={tenantId:string;title:string;seoDescription:string;theme:Record<string,string>;page:{title:string;slug:string;layout:Block[]}};
export const configuredHost=()=>process.env.KIAN_PORTAL_HOST?.trim().toLowerCase()||"";
export const resolvePortal=cache(async(slug="home"):Promise<WhiteLabel|null>=>{
 const host=configuredHost();
 if(!host||host.length>253||!host.includes(".")||!host.split(".").every(x=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(x))||! /^[a-z0-9-]{1,100}$/.test(slug))return null;
 try{const r=await api("/portal/resolve?host="+encodeURIComponent(host)+"&slug="+encodeURIComponent(slug));
 if(!r.ok)return null;
 const x=await r.json();
 if(!x||!guid(x.tenantId)||typeof x.title!=="string"||typeof x.seoDescription!=="string"||!x.page||x.page.slug!==slug||typeof x.page.title!=="string"||!Array.isArray(x.page.layout)||x.page.layout.length>100||!x.page.layout.every((b:any)=>b&&["Hero","Catalog","Live","Text","Banner"].includes(b.type)&&(b.title===undefined||typeof b.title==="string"&&b.title.length<=200)&&(b.text===undefined||typeof b.text==="string"&&b.text.length<=2000)))return null;
 const theme:Record<string,string>={};
 for(const k of ["primary","secondary","accent","background","foreground"])if(typeof x.theme?.[k]==="string"&&/^#[a-fA-F0-9]{6}$/.test(x.theme[k]))theme[k]=x.theme[k];
 return {tenantId:x.tenantId,title:x.title,seoDescription:x.seoDescription,theme,page:{title:x.page.title,slug,layout:x.page.layout.map((b:Block)=>({type:b.type,title:b.title,text:b.text}))}};
 }catch{return null;}
});
