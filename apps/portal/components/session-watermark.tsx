"use client";
import {useEffect,useState} from "react";
import type {Watermark} from "../lib/playback-protection";
export function SessionWatermark({policy}:{policy:Watermark}){const [index,setIndex]=useState(0);useEffect(()=>{const t=setInterval(()=>setIndex(i=>(i+1)%policy.positions.length),policy.moveIntervalSeconds*1000);return()=>clearInterval(t)},[policy]);const p=policy.positions[index%policy.positions.length];return <span aria-hidden="true" className="kian-session-watermark" style={{opacity:policy.opacityPercent/100,top:p.startsWith("Top")?12:undefined,bottom:p.startsWith("Bottom")?12:undefined,left:p.endsWith("Left")?12:undefined,right:p.endsWith("Right")?12:undefined}}>{policy.code}</span>}
