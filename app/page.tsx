import ThemeToggle from './theme-toggle';
import { ArrowDownRight, ArrowUpRight, Cloud, Code2, Database, Github, Linkedin, Server, Workflow } from 'lucide-react';
import { projects } from './projects';
const skills = [
  { title: 'Backend engineering', icon: Server, items: 'Java · Spring Boot · Spring Batch · REST APIs' },
  { title: 'Distributed systems', icon: Workflow, items: 'Microservices · Messaging · Event-driven processing' },
  { title: 'Data engineering', icon: Database, items: 'ETL · PostgreSQL · MongoDB · Redis' },
  { title: 'Cloud & full-stack', icon: Cloud, items: 'AWS · Docker · CI/CD · React · Next.js' }
];
export default function Home() {
  return <><a className="skip" href="#main">Skip to content</a>
    <header className="shell nav"><a className="brand" href="#home" aria-label="Clayton Pereira home">CP<span>.</span></a><nav aria-label="Main navigation"><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#contact">Contact</a><ThemeToggle/></nav></header>
    <main id="main" className="shell">
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow">SOFTWARE ENGINEERING / BRAZIL</p><h1 id="hero-title">Clayton Pereira<span>.</span></h1><h2>Senior Software Engineer</h2><p className="lead">Building scalable systems and digital products, from backend architecture to production delivery.</p><div className="actions"><a className="primary" href="#projects">Explore my work <ArrowDownRight size={18}/></a><a className="secondary" href="https://www.linkedin.com/in/clayton-pereira-96071797/">Connect on LinkedIn <ArrowUpRight size={16}/></a></div></div>
        <div className="hero-photo"><picture><source media="(max-width: 700px)" srcSet="/images/notebook-640.webp"/><img src="/images/notebook-1200.webp" alt="" width={1200} height={800} fetchPriority="high"/></picture><div className="photo-overlay"/><span className="photo-caption"><Code2 size={16}/> Engineering · Architecture · Delivery</span></div>
      </section>
      <section id="about" className="section"><p className="eyebrow">01 / ABOUT</p><h2>Engineering with a product mindset.</h2><p className="lead">I am a software engineer based in Brazil, focused on backend engineering with Java and Spring Boot, distributed applications, data processing and full-stack development. I enjoy turning complex requirements into maintainable software and building products end to end.</p><div className="skills">{skills.map(({title,icon:Icon,items})=><article className="panel" key={title}><Icon aria-hidden="true"/><h3>{title}</h3><p>{items}</p></article>)}</div></section>
      <section id="experience" className="section"><p className="eyebrow">02 / EXPERIENCE</p><h2>Professional focus.</h2><div className="panel experience"><h3>Backend &amp; full-stack software engineering</h3><p>Experience across enterprise applications, financial systems, data integration and web products. Core areas include Java services, batch processing, REST APIs, messaging, databases and delivery automation.</p><p>For my detailed employment history and professional background, visit my LinkedIn profile.</p><a className="text-link" href="https://www.linkedin.com/in/clayton-pereira-96071797/">Professional history <ArrowUpRight size={16}/></a></div></section>
      <section id="projects" className="section"><p className="eyebrow">03 / SELECTED WORK</p><h2>Products I build.</h2><div className="projects">{projects.map(p=><article className="panel project" key={p.slug}><p className="eyebrow">{p.type}</p><h3>{p.title}</h3><p>{p.summary}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><a className="text-link" href={'/projects/'+p.slug+'/'}>Read case study <ArrowUpRight size={16}/></a></article>)}</div></section>
      <section id="contact" className="section contact"><p className="eyebrow">04 / CONTACT</p><h2>Let's connect.</h2><p>Explore my work and professional profile.</p><div className="actions"><a className="primary" href="https://www.linkedin.com/in/clayton-pereira-96071797/"><Linkedin size={18}/> LinkedIn</a><a className="secondary" href="https://github.com/cpereiramt"><Github size={18}/> GitHub</a></div></section>
    </main><footer className="shell footer">© {new Date().getFullYear()} Clayton Pereira <span>Designed for clarity. Built for performance.</span></footer></>;
}
