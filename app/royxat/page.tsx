import {redirect} from "next/navigation"; import {getUser,homeOf} from "@/lib/auth"; import {Logo} from "@/components/ui"; import {ThemeToggle} from "@/components/ThemeToggle"; import {AuthForm} from "@/components/AuthForm";
export const metadata={title:"Hisob ochish"};
export default async function P(){const u=await getUser();if(u)redirect(homeOf(u));return <><header className="top"><Logo/><nav><ThemeToggle/></nav></header><main className="center"><AuthForm googleId={process.env.GOOGLE_CLIENT_ID} mode="register"/></main></>}
