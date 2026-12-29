import type {Metadata,Viewport} from "next"; import "@fontsource-variable/plus-jakarta-sans"; import {WebBackground} from "@/components/WebBackground"; import "./globals.css"; import {BRAND} from "@/lib/types";
export const metadata:Metadata={title:{default:`${BRAND}: mashq va mock test`,template:`%s · ${BRAND}`},description:"IELTS Listening, Reading, Writing va Speaking mashqlari, to‘liq mock test va o‘zbekcha izohlar."};
export const viewport:Viewport={themeColor:"#000000"};
export default function L({children}:{children:React.ReactNode}){return <html lang="uz" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:`try{document.documentElement.dataset.mode=localStorage.getItem("mielts-mode")||"dark"}catch(e){}`}}/></head><body><WebBackground/>{children}</body></html>}
