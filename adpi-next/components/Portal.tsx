"use client";

import { useEffect, useMemo, useState } from "react";

const ROOT = "/emirates/abu-dhabi";
type Hotspot = { label: string; page: number; x: number; y: number; w: number; h: number };
const headerHotspots: Hotspot[] = [
  {label:"Home",page:1,x:26.5,y:3.2,w:5.4,h:4.8},{label:"Services",page:3,x:32.2,y:3.2,w:6.3,h:4.8},
  {label:"Invest & JV",page:5,x:38.8,y:3.2,w:7.2,h:4.8},{label:"Finance",page:6,x:46.1,y:3.2,w:5.7,h:4.8},
  {label:"Support",page:44,x:51.8,y:3.2,w:6.2,h:4.8},{label:"Log in",page:2,x:85.3,y:2.6,w:6.1,h:5.2},
  {label:"Register",page:2,x:91.5,y:2.6,w:7,h:5.2},
];
const pageHotspots: Record<number, Hotspot[]> = {
  1:[
    {label:"Buy Property",page:4,x:21.3,y:38.3,w:9.7,h:10.2},{label:"Sell Property",page:12,x:31.2,y:38.3,w:9.7,h:10.2},
    {label:"Rent",page:13,x:41,y:38.3,w:9.7,h:10.2},{label:"Invest",page:5,x:50.8,y:38.3,w:9.7,h:10.2},
    {label:"JV Projects",page:5,x:21.3,y:48.6,w:9.7,h:10.1},{label:"Developer Portal",page:18,x:31.2,y:48.6,w:9.7,h:10.1},
    {label:"Bank Finance",page:6,x:41,y:48.6,w:9.7,h:10.1},{label:"FX & Rates",page:7,x:50.8,y:48.6,w:9.7,h:10.1},
    {label:"Create My ADPI ID",page:2,x:64.2,y:75.3,w:15.7,h:5.5},{label:"Browse as Guest",page:3,x:80.6,y:75.3,w:16.4,h:5.5},
  ],
  2:[{label:"Emirati Citizen",page:3,x:17,y:20.8,w:24.4,h:17},{label:"UAE Resident",page:3,x:42,y:20.8,w:24.4,h:17},{label:"Overseas Investor",page:4,x:67,y:20.8,w:24.4,h:17}],
  3:[{label:"Buy Property",page:4,x:18,y:29,w:18,h:16},{label:"Invest & JV",page:5,x:36.5,y:29,w:18,h:16},{label:"Finance",page:6,x:55,y:29,w:18,h:16},{label:"Rates",page:7,x:73.5,y:29,w:18,h:16}],
  4:[{label:"Request price",page:8,x:4,y:73,w:21,h:5},{label:"Book viewing",page:8,x:4,y:78.2,w:11,h:4.2},{label:"Request price",page:8,x:27,y:73,w:21,h:5},{label:"Request price",page:8,x:50,y:73,w:21,h:5}],
  5:[{label:"Review terms",page:8,x:80.5,y:49,w:15,h:4.8}],6:[{label:"Compare quote",page:8,x:19,y:80,w:12,h:4.2}],7:[{label:"Request quote",page:8,x:74,y:65,w:23,h:5.4}],
};
const clampPage=(value:number)=>Math.max(1,Math.min(50,Number.isFinite(value)?value:1));

export default function Portal(){
  const [page,setPage]=useState(1); const [loaded,setLoaded]=useState(false);
  useEffect(()=>{const p=new URLSearchParams(location.search),requested=Number(p.get("page")),legacy=p.get("screen");const map:Record<string,number>={home:1,access:2,profile:2,discover:4,verify:9,finance:6,journey:8,receipt:41,applications:42,support:44};setPage(clampPage(requested||(legacy?map[legacy]:1)||1))},[]);
  const navigate=(target:number)=>{const next=clampPage(target);setLoaded(false);setPage(next);history.replaceState(null,"",`${ROOT}/app.html?page=${next}`);scrollTo({top:0,behavior:"smooth"})};
  const hotspots=useMemo(()=>[...headerHotspots,...(pageHotspots[page]||[])],[page]);
  const src=`${ROOT}/reference/page-${String(page).padStart(2,"0")}.jpg`;
  return <main className="reference-portal" aria-label="ADPI web portal"><section className={`reference-stage ${loaded?"is-loaded":"is-loading"}`}><img key={src} src={src} alt={`ADPI portal screen ${page}`} onLoad={()=>setLoaded(true)} draggable={false}/><div className="reference-hotspots" aria-label="Interactive controls">{hotspots.map((s,i)=><button key={`${page}-${s.label}-${i}`} type="button" className="reference-hotspot" style={{left:`${s.x}%`,top:`${s.y}%`,width:`${s.w}%`,height:`${s.h}%`}} aria-label={s.label} title={s.label} onClick={()=>navigate(s.page)}/>)}</div></section></main>
}
