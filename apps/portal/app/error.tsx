"use client";
export default function ErrorPage({reset}:{error:Error&{digest?:string};reset:()=>void}){return <section className="container kian-message"><h1>ارتباط با سرویس برقرار نشد</h1><p>وضعیت اتصال و تنظیمات مرکز رسانه را بررسی کنید.</p><button className="theme-btn" onClick={reset}>تلاش مجدد</button><a className="kian-small" href="/centers">انتخاب مرکز</a></section>}
