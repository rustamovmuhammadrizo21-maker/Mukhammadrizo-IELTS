"use client"; import {useActionState} from "react"; import {addItem,resetPassword} from "@/app/actions";
const EX=`{
  "id": "reading-cities", "skill": "reading", "part": 1,
  "title": "Green cities", "topic": "Environment", "minutes": 10,
  "passage": [{"t": "First paragraph..."}],
  "groups": [{"kind": "tfng", "labels": ["TRUE","FALSE","NOT GIVEN"], "head": "Write TRUE, FALSE or NOT GIVEN.",
    "items": [{"n": 1, "q": "..."}]}],
  "answers": {"1": ["TRUE"]}, "explain": {"1": "Why this is the answer"}
}`;
export function AddItem(){const [s,a,p]=useActionState(addItem,null);return <form action={a} className="stack"><label>Exercise (JSON)<textarea name="json" rows={12} required placeholder={EX} spellCheck={false} className="code"/></label>{s?.error&&<p className="error" role="alert">{s.error}</p>}{s?.ok&&<p className="okmsg" role="status">{s.ok}</p>}<button className="btn small" disabled={p}>Add exercise</button></form>}
export function ResetPw(){const [s,a,p]=useActionState(resetPassword,null);return <form action={a} className="stack"><label>Student’s username<input name="username" required autoCapitalize="none"/></label>{s?.error&&<p className="error" role="alert">{s.error}</p>}{s?.ok&&<p className="okmsg" role="status">{s.ok}</p>}<button className="btn small ghost" disabled={p}>Create new password</button></form>}
