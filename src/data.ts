import {getCollection} from 'astro:content';
export const url=(path='')=>import.meta.env.BASE_URL.replace(/\/$/,'')+'/'+path;
export const centre='https://www.simula.no/research/research-centres/caiss-centre-ai-security-and-safety';
export const people=(await getCollection('people')).sort((a,b)=>a.data.role.localeCompare(b.data.role));
export const papers=(await getCollection('publications')).sort((a,b)=>b.data.date.localeCompare(a.data.date));
export const dateLabel=(date:string)=>new Date(date).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
