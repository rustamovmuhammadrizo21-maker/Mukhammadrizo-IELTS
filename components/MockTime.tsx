import {SKILL_NAME,type Skill} from "@/lib/types";
export const MOCK_MIN:Record<Skill,number>={listening:35,reading:60,writing:60,speaking:14};
/** Mock bo'limlari: har birining eni vaqtiga mos */
export const MockTime=({skills,done=0}:{skills:Skill[];done?:number})=><ol className="mtime" style={{gridTemplateColumns:skills.map(s=>`minmax(0,${Math.max(MOCK_MIN[s],26)}fr)`).join(" ")}}>{skills.map((s,i)=><li key={s} className={i<done?"done":""}><b>{SKILL_NAME[s]}</b><span>{i<done?"topshirildi":`${MOCK_MIN[s]} daqiqa`}</span></li>)}</ol>;
