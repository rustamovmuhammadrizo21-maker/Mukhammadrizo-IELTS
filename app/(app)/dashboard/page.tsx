import {requireUser} from "@/lib/auth"; import {StudentDashboard} from "@/components/StudentDashboard";
export const metadata={title:"Dashboard"};
export default async function D(){const u=await requireUser();return <StudentDashboard u={u} own/>}
