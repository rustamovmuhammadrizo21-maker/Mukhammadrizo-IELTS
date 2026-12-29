import {scrypt,randomBytes,timingSafeEqual} from "node:crypto"; import {promisify} from "node:util";
const s=promisify(scrypt);
export async function hashPassword(p){const salt=randomBytes(16).toString("hex");return salt+":"+(await s(p,salt,64)).toString("hex")}
export async function verifyPassword(p,h){const [salt,k]=h.split(":");const a=await s(p,salt,64);const b=Buffer.from(k,"hex");return a.length===b.length&&timingSafeEqual(a,b)}
