import type { Config } from "tailwindcss";
export default { content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],
theme:{extend:{colors:{ivory:"#F0FBFB",sand:"#B6E6E8",gold:"#1DE5E2",goldd:"#087A7D",ink:"#014047",chart:"#14607F"},
fontFamily:{serif:["var(--font-serif)","serif"],sans:["var(--font-sans)","sans-serif"]}}},plugins:[]} satisfies Config;
