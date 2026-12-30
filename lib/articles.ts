import "server-only"; import data from "@/content/articles.json";
export type Quiz={q:string;o:string[];a:number;quote?:string;why:string};
export type Article={slug:string;title:string;topic:string;words:number;min:number;note?:string;body:{h?:string;t?:string}[];vocab:{w:string;uz:string;d:string;ex:string}[];qs:Quiz[]};
export const ARTICLES=data as unknown as Article[];
export const TOPICS:Record<string,string>={history:"History and science",skills:"Study skills",growth:"Personal growth",health:"Health",culture:"Culture and sport",faith:"Faith"};
export const getArticle=(slug:string)=>ARTICLES.find(a=>a.slug===slug)??null;
