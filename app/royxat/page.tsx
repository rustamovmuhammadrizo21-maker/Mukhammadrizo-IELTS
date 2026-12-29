import {redirect} from "next/navigation"; import {getUser} from "@/lib/auth"; import {Logo} from "@/components/ui"; import {ThemeToggle} from "@/components/ThemeToggle"; import {AuthForm} from "@/components/AuthForm";
export const metadata={title:"Hisob ochish"};
export default async function P(){if(await getUser())redirect("/dashboard");return <><header className="top"><Logo/><nav><ThemeToggle/></nav></header><main className="center"><AuthForm mode="register"/></main></>}
