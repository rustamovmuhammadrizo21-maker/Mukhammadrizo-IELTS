import {redirect} from "next/navigation"; import {getUser} from "@/lib/auth"; import {Logo} from "@/components/ui"; import {WebBackground} from "@/components/WebBackground"; import {AuthForm} from "@/components/AuthForm";
export const metadata={title:"Log in"};
export default async function P(){if(await getUser())redirect("/dashboard");return <div className="night authpage"><WebBackground/><header className="top"><Logo/></header><main className="center"><AuthForm googleId={process.env.GOOGLE_CLIENT_ID} mode="login"/></main></div>}
