/* Turns whatever the admin pastes (Google Maps link, embed code, or coordinates) into an exact-location embed. Never searches by name. */
export type MapRes={embed:string;link:string}|null;
const okLat=(n:string)=>Math.abs(parseFloat(n))<=90,okLng=(n:string)=>Math.abs(parseFloat(n))<=180;
const mk=(la:string,ln:string)=>({embed:`https://maps.google.com/maps?q=${la},${ln}&z=17&output=embed`,link:`https://www.google.com/maps?q=${la},${ln}`});
export function toEmbed(input:string):MapRes{
  const s=(input||"").trim();if(!s)return null;
  const ifr=s.match(/src=["']([^"']+)["']/i);
  if(ifr){const u=ifr[1];return /^https:\/\/(www\.)?google\.[a-z.]+\/maps/i.test(u)||/^https:\/\/maps\.google\.[a-z.]+/i.test(u)?{embed:u,link:u}:null}
  const plain=s.match(/^(-?\d{1,3}(?:\.\d+)?)\s*[, ]\s*(-?\d{1,3}(?:\.\d+)?)$/);
  if(plain)return okLat(plain[1])&&okLng(plain[2])?mk(plain[1],plain[2]):null;
  if(!/^https?:\/\//i.test(s)||/maps\.app\.goo\.gl|goo\.gl\/maps/i.test(s))return null;
  if(/\/maps\/embed/i.test(s))return{embed:s,link:s};
  const cid=s.match(/[?&]cid=(\d+)/);if(cid)return{embed:`https://www.google.com/maps?cid=${cid[1]}&output=embed`,link:`https://www.google.com/maps?cid=${cid[1]}`};
  const pin=s.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);if(pin&&okLat(pin[1])&&okLng(pin[2]))return mk(pin[1],pin[2]);
  const at=s.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);if(at&&okLat(at[1])&&okLng(at[2]))return mk(at[1],at[2]);
  const q=s.match(/[?&](?:q|ll|query|destination|center)=(-?\d+(?:\.\d+)?)(?:,|%2C)\s*(-?\d+(?:\.\d+)?)/i);if(q&&okLat(q[1])&&okLng(q[2]))return mk(q[1],q[2]);
  return null;
}
export function mapErr(input:string){
  const s=(input||"").trim();if(!s)return "";
  if(toEmbed(s))return "";
  if(/maps\.app\.goo\.gl|goo\.gl\/maps/i.test(s))return "Short links cannot be read. Open the link in your browser and copy the full address from the address bar, or use Share → Embed a map and paste the iframe code.";
  return "We could not find an exact location in this. Paste the full Google Maps link, the embed (iframe) code, or coordinates like 12.646432, 80.203842.";
}
