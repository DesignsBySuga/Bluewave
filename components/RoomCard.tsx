import Link from "next/link";
import {MapPin, CalendarX2} from "lucide-react";
import {Room} from "@/lib/data";
import Tilt from "./Tilt";
import {opt} from "@/lib/img";

export default function RoomCard({r, unavailable = false, dates}: {r: Room; unavailable?: boolean; dates?: {ci: string; co: string}}) {
  return (
    <Tilt className="h-full"><div className="relative h-full">
      <Link href={`/rooms/${r.slug}${dates ? `?in=${dates.ci}&out=${dates.co}` : ""}`} className={`group block h-full overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-2xl ${unavailable ? "opacity-60 blur-[2px]" : ""}`}>
        <div className="relative overflow-hidden"><img src={opt(r.img, 640)} alt={r.name} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110" /><span className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-xs text-ivory">{r.ac ? "AC room" : "Non-AC room"}</span></div>
        <div className="p-5"><h3 className="font-serif text-2xl">{r.name}</h3><p className="mt-1 text-sm text-ink/60">in {r.villaName}</p><p className="mt-1 flex items-center gap-1 text-sm text-ink/60"><MapPin size={14} />{r.location}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 text-sm text-ink/70"><span>👥 {r.guests} guests</span><span>🛏️ {r.beds} bed{r.beds > 1 ? "s" : ""}</span></div>
          <p className="mt-4 font-semibold text-goldd">₹{r.price.toLocaleString("en-IN")} <span className="text-xs font-normal text-ink/60">/ 24 hrs</span>{!!r.price12 && <span className="ml-2 text-xs font-normal text-ink/60">· ₹{r.price12.toLocaleString("en-IN")} / 12 hrs</span>}</p></div>
      </Link>
      {unavailable && <span role="status" className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-ivory shadow-xl"><CalendarX2 size={15} />Not available for your dates</span>}
    </div></Tilt>
  );
}
