"use client";
import {useActionState} from "react";
import {renew,logout} from "../actions";
export default function Page(){const [state,action,pending]=useActionState(renew,{error:""});return <section className="container kian-message"><h1>تمدید نشست</h1><form action={action}>{state.error&&<p role="alert">{state.error}</p>}<button className="theme-btn" disabled={pending}>تمدید نشست</button></form><form action={logout}><button className="kian-small">خروج و ورود مجدد</button></form></section>}
