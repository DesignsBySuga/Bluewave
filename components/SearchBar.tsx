"use client";
import {useRef,useState} from "react";import {useRouter} from "next/navigation";import {Search,Minus,Plus,MapPin,ChevronDown,CalendarDays} from "lucide-react";import {motion} from "framer-motion";import {locations as defaultLocations} from "@/lib/data";
const today=new Date().toISOString().slice(0,10);
const F="flex h-14 items-center rounded-md bg-ivory px-3 text-sm text-ink shadow-inner";
const fmt=(v:string)=>new Date(v+"T00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
function DateField({label,value,onChange,min}:{label:string;value:string;onChange:(v:string)=>void;min:string}){
return <div className="relative flex min-w-0 flex-1 items-center justify-between gap-2"><span className={`truncate ${value?"":"text-ink/55"}`}>{value?fmt(value):label}</span><CalendarDays size={16} className="shrink-0 text-ink/60"/>
<input type="date" aria-label={label} min={min} value={value} onChange={e=>onChange(e.target.value)} onClick={e=>e.currentTarget.showPicker?.()} className="absolute inset-0 h-full w-full cursor-pointer opacity-0"/></div>}
function Step({label,v,s,min}:{label:string;v:number;s:(n:number)=>void;min:number}){const b="grid h-6 w-6 place-items-center rounded-full border border-gold bg-white transition hover:bg-gold";
return <div><span className="block text-[10px] leading-none text-ink/60">{label}</span><span className="mt-1 inline-flex items-center gap-2"><button type="button" aria-label={`Less ${label}`} onClick={()=>s(Math.max(min,v-1))} className={b}><Minus size={11}/></button><b className="w-4 text-center text-sm">{v}</b><button type="button" aria-label={`More ${label}`} onClick={()=>s(v+1)} className={b}><Plus size={11}/></button></span></div>}
export default function SearchBar({locations=defaultLocations}:{locations?:string[]}){const r=useRouter();const [loc,setLoc]=useState("");const [ci,setCi]=useState("");const [co,setCo]=useState("");const [a,setA]=useState(2);const [c,setC]=useState(0);
const [err,setErr]=useState("");
const go=()=>{if(ci&&co&&co<=ci){setErr("Check-out must be after check-in.");return}setErr("");const q=new URLSearchParams();if(loc)q.set("location",loc);if(ci)q.set("in",ci);if(co)q.set("out",co);q.set("guests",String(a+c));r.push(`/villas?${q}`)};
return <motion.div initial={{opacity:0,y:50}} animate={{opacity:1,y:0}} transition={{delay:.4,duration:.8}} className="relative z-20 mx-auto -mt-10 max-w-6xl px-4">{err&&<p role="alert" className="mb-2 rounded-lg bg-white px-4 py-2 text-sm text-red-700 shadow">{err}</p>}
<div className="grid items-center gap-3 rounded-xl bg-gold px-4 py-6 shadow-2xl md:grid-cols-[auto_1.2fr_1.5fr_1.3fr_auto]">
<div className="flex items-center gap-2 px-2 text-sm font-semibold text-ink"><MapPin size={18}/>Find a Location</div>
<label className={`${F} relative`}><span className="sr-only">Location</span><select value={loc} onChange={e=>setLoc(e.target.value)} className="h-full w-full appearance-none bg-transparent pr-6 outline-none"><option value="">Where are you going?</option>{locations.map(l=><option key={l}>{l}</option>)}</select><ChevronDown size={16} className="pointer-events-none absolute right-3"/></label>
<div className={`${F} gap-3`}><DateField label="Check in" value={ci} onChange={v=>{setCi(v);if(co&&v>co)setCo("")}} min={today}/><span className="h-6 w-px bg-sand"/><DateField label="Check out" value={co} onChange={setCo} min={ci||today}/></div>
<div className={`${F} justify-around gap-4`}><Step label="Adults" v={a} s={setA} min={1}/><span className="h-8 w-px bg-sand"/><Step label="Child" v={c} s={setC} min={0}/></div>
<motion.button whileHover={{scale:1.04}} whileTap={{scale:.96}} onClick={go} className="flex h-14 items-center justify-center gap-2 rounded-md bg-[#014047] px-8 text-sm font-semibold text-ivory transition hover:bg-ink"><Search size={17}/>Search</motion.button></div></motion.div>}
