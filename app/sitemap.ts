import {villas,seedRooms,SITE} from "@/lib/data";
import {getVillas,getRooms} from "@/lib/db";
export default async function sitemap(){const [v,r]=await Promise.all([getVillas().catch(()=>villas),getRooms().catch(()=>seedRooms)]);
return [...["","/villas","/about","/contact"].map(p=>({url:SITE+p})),...v.map(x=>({url:`${SITE}/villas/${x.slug}`})),...r.map(x=>({url:`${SITE}/rooms/${x.slug}`}))]}
