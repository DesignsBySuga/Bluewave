"use client";
import {useEffect,useState} from "react";import {sb} from "@/lib/supabase";import Crud from "@/components/admin/Crud";import {FileField,useToast,card,h1} from "@/components/admin/ui";
const IMGS=[["about_hero_image","About page – top banner"],["about_image","About page – side photo"],["bookdirect_image","Home – “Book direct” banner photo"],["news_image","Home – “Your Best Stay Starts Here” photo"],["villas_hero_image","Villas page – top banner"],["contact_hero_image","Contact page – top banner"]];
function SiteImages(){const [s,setS]=useState<Record<string,string>>({});const t=useToast();
useEffect(()=>{sb!.from("settings").select("*").then(({data})=>setS(Object.fromEntries((data||[]).map((r:any)=>[r.key,r.value]))))},[]);
const set=async(k:string,v:string)=>{setS(x=>({...x,[k]:v}));const r=await sb!.from("settings").upsert({key:k,value:v});r.error?t.fail(r.error.message):t.ok(v?"Image saved":"Image removed – default will be used")};
return <section><div className="mb-3"><h2 className="font-serif text-2xl text-ink">Site images</h2><p className="text-sm text-ink/60">Photos used on the Home, About, Villas and Contact pages. They save as soon as you upload. If removed, a default photo is shown.</p></div>
<div className="grid gap-4 sm:grid-cols-2">{IMGS.map(([k,l])=><div key={k} className={card}><FileField label={l} kind="image" folder="site" value={s[k]||""} onChange={v=>set(k,v)}/></div>)}</div>{t.node}</section>}
export default function Media(){return <><h1 className={h1+" mb-8"}>Media</h1>
<Crud table="hero_banners" title="Home hero banners" hint="The large rotating photos at the top of the home page. An image is required." addLabel="Add banner" folder="hero" fields={[{k:"title",label:"Heading",t:"text",required:true,max:60},{k:"subtitle",label:"Sub heading",t:"text",max:100},{k:"image",label:"Banner image",t:"image",required:true},{k:"sort",label:"Order (1 shows first)",t:"number"}]}/>
<Crud table="stories" title="Videos under the search bar" hint="The round video circles. A thumbnail and a video are required." addLabel="Add video" folder="stories" fields={[{k:"title",label:"Name",t:"text",required:true,max:30},{k:"thumbnail",label:"Round thumbnail",t:"image",required:true},{k:"video",label:"Video (MP4)",t:"video",required:true},{k:"sort",label:"Order",t:"number"}]}/>
<SiteImages/></>}
