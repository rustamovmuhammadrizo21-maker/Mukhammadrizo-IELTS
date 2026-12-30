import {notFound,redirect} from "next/navigation"; import {requireUser} from "@/lib/auth"; import {getAttempt} from "@/lib/attempts"; import {Player} from "@/components/Player";
export const metadata={title:"Test"};
export default async function T({params}:{params:Promise<{id:string}>}){const u=await requireUser();const a=await getAttempt((await params).id);if(!a||a.user_id!==u.id)notFound();if(a.finished_at)redirect(`/results/${a.id}`);
 return <Player key={a.section} id={a.id} kind={a.kind} title={a.title} sections={a.sections} section={a.section} answers={a.answers} running={!!a.section_started}/>}
