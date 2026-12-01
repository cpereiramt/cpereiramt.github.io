import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { projects } from '../../projects';
export const dynamicParams = false;
export function generateStaticParams(){ return projects.map(p=>({slug:p.slug})); }
type Props = { params: Promise<{slug:string}> };
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params; const p=projects.find(x=>x.slug===slug); if(!p)return {};
 return {title:p.title+' | Clayton Pereira',description:p.summary,alternates:{canonical:'/projects/'+p.slug+'/'}};
}
export default async function Project({params}:Props){
 const {slug}=await params; const p=projects.find(x=>x.slug===slug); if(!p)notFound();
 return <main className="shell case-study"><a className="text-link" href="/#projects">← Back to portfolio</a><p className="eyebrow">{p.type}</p><h1>{p.title}</h1><p className="lead">{p.summary}</p><section className="section"><h2>Engineering overview</h2><p>{p.detail}</p><h2>Technology stack</h2><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><h2>Explore the project</h2><div className="actions">{p.links.map(l=><a key={l.url} className="secondary" href={l.url}>{l.label} ↗</a>)}</div></section></main>;
}
