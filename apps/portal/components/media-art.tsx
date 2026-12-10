"use client";
import {useState} from "react";
import {Film,Headphones} from "lucide-react";
export function MediaArt({id,kind,size=48}:{id:string;kind:string;size?:number}){
 const [failed,setFailed]=useState(false);
 return <><span className="kian-art-fallback" aria-hidden="true">{kind==="Audio"?<Headphones size={size}/>:<Film size={size}/>}</span>{!failed&&<img className="kian-cover-image" src={"/api/cover/"+encodeURIComponent(id)} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>}</>
}
