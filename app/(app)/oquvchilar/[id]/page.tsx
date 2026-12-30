import Link from "next/link"; import {notFound} from "next/navigation"; import {requireAdmin} from "@/lib/auth"; import {one} from "@/lib/db"; import {StudentDashboard,type Learner} from "@/components/StudentDashboard";
export const metadata={title:"O‘quvchi"};
export default async function P({params}:{params:Promise<{id:string}>}){await requireAdmin();const id=Number((await params).id);const s=Number.isInteger(id)&&id>0&&id<2**31?await one<Learner&{username:string;email:string|null}>("select id,name,target,daily_goal,username,email from users where id=$1",[id]):null;if(!s)notFound();
 return <><p className="eyebrow"><Link href="/oquvchilar">O‘quvchilar</Link></p><StudentDashboard u={s} own={false} login={s.email??s.username}/></>}
