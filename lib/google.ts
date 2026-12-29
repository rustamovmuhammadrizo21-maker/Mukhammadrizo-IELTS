import {createRemoteJWKSet,jwtVerify} from "jose";
const keys=createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
export type GoogleUser={sub:string;email:string;name:string};
/** Google bergan tokenning imzosi, muddati va aynan shu sayt uchunligini tekshiradi */
export async function verifyGoogle(token:string,clientId:string):Promise<GoogleUser|null>{try{
 const {payload:p}=await jwtVerify(token,keys,{audience:clientId,issuer:["https://accounts.google.com","accounts.google.com"],algorithms:["RS256"],requiredClaims:["exp","sub"]});
 if(p.email_verified!==true||typeof p.email!=="string"||!p.sub)return null;
 return {sub:p.sub,email:p.email.toLowerCase(),name:(typeof p.name==="string"&&p.name.trim()?p.name.trim():p.email.split("@")[0]).slice(0,60)}
}catch(e){console.error("google:",(e as Error).message);return null}}
