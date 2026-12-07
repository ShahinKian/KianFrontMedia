import Link from "next/link";
import {requireScope} from "../../lib/session";
import {playlists,pageNumber} from "../../lib/personal";
import {CreatePlaylist} from "../../components/personal-forms";
export default async function Page({searchParams}:{searchParams:Promise<{page?:string}>}){const s=await requireScope(),page=pageNumber((await searchParams).page),d=await playlists(s,page);return <section className="container kian-message"><h1>فهرست‌های پخش من</h1><div className="kian-choice-grid">{d.items.map(x=><Link className="kian-choice" key={x.id} href={"/playlists/"+x.id}>{x.title}</Link>)}</div>{!d.items.length&&<p>موردی برای نمایش نیست.</p>}<nav className="kian-pagination">{page>1&&<Link href={"?page="+(page-1)}>قبلی</Link>}{d.hasMore&&page<1000&&<Link href={"?page="+(page+1)}>بعدی</Link>}</nav><CreatePlaylist/></section>}
