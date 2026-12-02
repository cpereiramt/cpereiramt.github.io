import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { projects } from '../../projects';
import ThemeToggle from '../../theme-toggle';
export const dynamicParams = false;
export function generateStaticParams(){ return projects.map(p=>({slug:p.slug})); }
type Props = { params: Promise<{slug:string}> };
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params; const p=projects.find(x=>x.slug===slug); if(!p)return {};
 const title=p.title+' | Clayton Pereira';
 return {title,description:p.summary,alternates:{canonical:'/projects/'+p.slug+'/'},openGraph:{title,description:p.summary,url:'/projects/'+p.slug+'/',type:'website'}};
}
export default async function Project({params}:Props){
 const {slug}=await params; const p=projects.find(x=>x.slug===slug); if(!p)notFound();
 const screenshot = 'screenshot' in p ? p.screenshot : undefined;
 return <><a className="skip" href="#main">Skip to content</a><header className="shell nav"><a className="brand" href="/">CP<span>.</span></a><div className="nav-actions"><a className="text-link" href="/#projects">← Portfolio</a><ThemeToggle/></div></header><main id="main" className="shell case-study">
 <p className="eyebrow">CASE STUDY / {p.type}</p><h1>{p.title}</h1><p className="lead">{p.summary}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="actions">{p.links.map(l=><a key={l.url} className="secondary" href={l.url}>{l.label}<ArrowUpRight size={16}/></a>)}</div>
 <section className="section"><h2>Problem &amp; solution</h2><div className="skills"><article className="panel"><h3>Problem</h3><p>{p.problem}</p></article><article className="panel"><h3>Solution</h3><p>{p.solution}</p></article></div></section>
 {screenshot && (
   <section className="section" aria-labelledby="product-preview">
     <h2 id="product-preview">Product preview</h2>
     <figure className="product-screenshot">
       <img
         src={screenshot.src}
         alt={screenshot.alt}
         width={screenshot.width}
         height={screenshot.height}
         loading="lazy"
         decoding="async"
       />
       <figcaption>
         <a className="text-link" href={screenshot.url}>
           {screenshot.linkLabel} <ArrowUpRight size={16} aria-hidden="true"/>
         </a>
       </figcaption>
     </figure>
   </section>
 )}
 <section className="section"><h2>Architecture overview</h2><p>Conceptual view of repository components and responsibilities.</p><ol className="architecture">{p.architecture.map((step,i)=><li key={step}><div className="panel"><span className="eyebrow">LAYER {String(i+1).padStart(2,'0')}</span><h3>{step}</h3></div>{i<p.architecture.length-1&&<ArrowDown aria-hidden="true" className="architecture-arrow" size={20}/>}</li>)}</ol></section>
 <section className="section"><h2>Engineering decisions</h2><div className="skills">{p.decisions.map(d=><article className="panel" key={d.title}><h3>{d.title}</h3><p>{d.detail}</p></article>)}</div></section>
 <section className="section"><h2>Infrastructure &amp; delivery</h2><p>{p.delivery}</p><h2>Roadmap</h2><p>{p.roadmap}</p></section>
 <section className="section"><h2>Technical references</h2><div className="actions">{p.evidence.map(e=><a className="secondary" key={e.url} href={e.url}>{e.label}<ArrowUpRight size={16}/></a>)}</div></section></main><footer className="shell footer">© {new Date().getFullYear()} Clayton Pereira <a className="text-link" href="/#contact">Contact</a></footer></>;
}
