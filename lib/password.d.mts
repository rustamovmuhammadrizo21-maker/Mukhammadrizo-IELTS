export function hashPassword(p:string):Promise<string>;
export function verifyPassword(p:string,h:string):Promise<boolean>;
