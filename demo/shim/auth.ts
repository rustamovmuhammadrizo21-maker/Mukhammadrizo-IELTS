import {store} from "./db";const u=()=>({id:1,username:"mukhammadrizo",name:"Mukhammadrizo",role:"admin" as const,target:store.target});
export const getUser=async()=>u(),requireUser=getUser,requireAdmin=getUser;
