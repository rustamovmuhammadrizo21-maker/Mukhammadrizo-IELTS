import {ROLE} from "@/lib/center";
export const RoleChecks=({init}:{init:string[]})=><fieldset className="checks full"><legend>Rollari</legend><div>{Object.entries(ROLE).map(([k,t])=><label key={k}><input type="checkbox" name="roles" value={k} defaultChecked={init.includes(k)}/><span>{t}</span></label>)}</div></fieldset>;
