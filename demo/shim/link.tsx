import {toHash} from "./router";export default function Link({href,...p}:React.AnchorHTMLAttributes<HTMLAnchorElement>&{href:string}){return <a href={toHash(href)} {...p}/>}
