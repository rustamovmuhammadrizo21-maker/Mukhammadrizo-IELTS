import {redirect} from "next/navigation"; import {getUser} from "@/lib/auth"; import {Logo} from "@/components/ui"; import {WebBackground} from "@/components/WebBackground"; import {AuthForm} from "@/components/AuthForm";
export const metadata={title:"Hisob ochish"};
export default async function P(){if(await getUser())redirect("/dashboard");return <div className="navy authpage"><WebBackground/><header className="top"><Logo/></header><main className="center"><AuthForm googleId={process.env.GOOGLE_CLIENT_ID} mode="register"/></main></div>}
