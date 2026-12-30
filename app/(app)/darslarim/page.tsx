import {requireRole} from "@/lib/auth"; import {StudentView} from "@/components/StudentView";
export const metadata={title:"Darslarim"};
export default async function P(){const u=await requireRole("student");return <><h1>Darslarim</h1><StudentView id={u.id} money self/></>}
