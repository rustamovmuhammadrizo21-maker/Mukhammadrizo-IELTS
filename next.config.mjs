// Eski o'zbekcha manzillar yangisiga yo'naltiriladi
const MOVED={kirish:"login",royxat:"signup",mashq:"practice","maqolalar/:slug*":"articles/:slug*","natija/:id":"results/:id","oquvchilar/:id*":"students/:id*","admin/baholash/:id":"admin/grade/:id"};
export default {
  async redirects(){return Object.entries(MOVED).map(([a,b])=>({source:"/"+a,destination:"/"+b,permanent:true}))},
  async headers(){return [{source:"/:path*",headers:[
    {key:"X-Content-Type-Options",value:"nosniff"},{key:"X-Frame-Options",value:"DENY"},
    {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},{key:"Permissions-Policy",value:"microphone=(self), camera=()"}]}]}
};
