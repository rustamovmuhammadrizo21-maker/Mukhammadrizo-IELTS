import {requireUser} from "@/lib/auth"; import {Shell} from "@/components/Shell";
export default async function L({children}:{children:React.ReactNode}){return <Shell u={await requireUser()}>{children}</Shell>}
