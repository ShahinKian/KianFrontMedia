"use client";
import {useActionState,useState} from "react";
import {savePreferences} from "../app/preference-actions";
import {tr,isLocale,isCalendar,isZone,formatDate,formatNumber,formatCurrency,type Preferences} from "../lib/localization";
export function LocalePicker({value,sampleUtc}:{value:Preferences;sampleUtc:string}){
 const [p,setP]=useState(value);
 const [state,action,pending]=useActionState(savePreferences,{error:"",success:""});
 const t=(fa:string,en:string,ar:string)=>tr(p.locale,fa,en,ar);
 return <details className="kian-locale"><summary>{t("زبان و منطقه","Language & region","اللغة والمنطقة")} · {value.locale.slice(0,2).toUpperCase()}</summary><form action={action} lang={p.locale} dir={p.locale==="en-US"?"ltr":"rtl"}>
 <label>{t("زبان","Language","اللغة")}<select name="locale" value={p.locale} onChange={e=>{const v=e.target.value;if(isLocale(v))setP(x=>({...x,locale:v}))}}><option value="fa-IR">فارسی</option><option value="en-US">English</option><option value="ar-SA">العربية</option></select></label>
 <label>{t("تقویم","Calendar","التقويم")}<select name="calendar" value={p.calendar} onChange={e=>{const v=e.target.value;if(isCalendar(v))setP(x=>({...x,calendar:v}))}}><option value="persian">{t("شمسی","Persian","الهجري الشمسي")}</option><option value="gregory">{t("میلادی","Gregorian","الميلادي")}</option><option value="islamic-umalqura">{t("قمری","Hijri","الهجري")}</option></select></label>
 <label>{t("منطقه زمانی","Time zone","المنطقة الزمنية")}<input name="timeZone" value={p.timeZone} onChange={e=>setP(x=>({...x,timeZone:e.target.value}))} maxLength={80} required dir="ltr"/></label>
 <p>{isZone(p.timeZone)?formatDate(sampleUtc,p):"—"} · {formatNumber(1234.56,p)} · {formatCurrency(1234.56,"EUR",p)}</p>
 <button type="submit" disabled={pending||!isZone(p.timeZone)}>{t("ذخیره","Save","حفظ")}</button>{state.error&&<p role="alert">{state.error}</p>}{state.success&&<p role="status">{state.success}</p>}<small>{t("ترجمه صفحات عملیاتی هنوز کامل نیست.","Operational page translations are not complete.","ترجمة الصفحات التشغيلية غير مكتملة.")}</small></form></details>
}
