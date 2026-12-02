import ThemeToggle from './theme-toggle';
import { ArrowDownRight, ArrowUpRight, Cloud, Database, Github, Linkedin, Server, Workflow } from 'lucide-react';
import { projects } from './projects';
const profile = {
  name: 'Clayton Pereira',
  jobTitle: 'Senior Software Engineer',
  url: 'https://claytonpereira.com/',
  linkedin: 'https://www.linkedin.com/in/clayton-pereira-96071797/',
  github: 'https://github.com/cpereiramt'
};

const profileSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: profile.url,
  inLanguage: 'en',
  mainEntity: {
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.jobTitle,
    url: profile.url,
    sameAs: [profile.linkedin, profile.github]
  }
};

const skills = [
  { title: 'Backend engineering', icon: Server, items: 'Java · Spring Boot · Spring Batch · REST APIs' },
  { title: 'Distributed systems', icon: Workflow, items: 'Microservices · Messaging · Event-driven processing' },
  { title: 'Data engineering', icon: Database, items: 'ETL · PostgreSQL · MongoDB · Redis' },
  { title: 'Cloud & full-stack', icon: Cloud, items: 'AWS · Docker · CI/CD · React · Next.js' }
];
export default function Home() {
  return <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema).replace(/</g, '\\u003c') }}
    />
    <a className="skip" href="#main">Skip to content</a>
    <header className="shell nav"><a className="brand" href="#home" aria-label="Clayton Pereira home">CP<span>.</span></a><nav aria-label="Main navigation"><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#contact">Contact</a><ThemeToggle/></nav></header>
    <main id="main" className="shell">
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow">SOFTWARE ENGINEERING / BRAZIL</p><h1 id="hero-title">{profile.name}<span>.</span></h1><h2>{profile.jobTitle}</h2><p className="lead">I build Java and Spring Boot services, data pipelines, and full-stack products.</p><div className="actions"><a className="primary" href="#projects">View projects <ArrowDownRight size={18}/></a><a className="secondary" href={profile.linkedin}>Connect on LinkedIn <ArrowUpRight size={16}/></a></div></div>
        <div className="hero-photo" aria-hidden="true">
          <picture>
            <img
              src="/images/notebook-1200.webp"
              srcSet="/images/notebook-640.webp 640w, /images/notebook-1200.webp 1200w"
              sizes="(max-width: 700px) calc(100vw - 2rem), (max-width: 1168px) 46vw, 506px"
              alt=""
              width={1200}
              height={800}
              fetchPriority="high"
            />
          </picture>
        </div>
      </section>
      <section id="about" className="section"><p className="eyebrow">About</p><h2>Engineering with a product mindset.</h2><p className="lead">I am a software engineer based in Brazil, focused on backend engineering with Java and Spring Boot, distributed applications, data processing and full-stack development. I enjoy turning complex requirements into maintainable software and building products end to end.</p><div className="skills">{skills.map(({title,icon:Icon,items})=><article className="panel" key={title}><Icon aria-hidden="true"/><h3>{title}</h3><p>{items}</p></article>)}</div></section>
      <section id="experience" className="section" aria-labelledby="experience-title">
        <h2 id="experience-title">Professional experience</h2>
        <p className="lead">I build backend services and data pipelines, with experience delivering full-stack web applications.</p>
        <div className="skills">
          <article className="panel">
            <h3>Financial systems at South System / PagoNxt</h3>
            <p>Worked on Java and Spring Boot services and Spring Batch jobs for financial data processing. Integrated file and database sources and investigated failures in batch execution and transaction handling.</p>
          </article>
          <article className="panel">
            <h3>Full-stack web development</h3>
            <p>Built web application features across React interfaces, Node.js services and REST APIs, with experience integrating relational and document databases.</p>
          </article>
        </div>
        <a className="text-link" href={profile.linkedin}>
          View career history on LinkedIn <ArrowUpRight size={16} aria-hidden="true"/>
        </a>
      </section>
      <section id="projects" className="section"><h2>Selected projects</h2><div className="projects">{projects.map(p=><article className="panel project" key={p.slug}><p className="eyebrow">{p.type}</p><h3>{p.title}</h3><p>{p.summary}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><a className="text-link" href={'/projects/'+p.slug+'/'} aria-label={'Read case study: ' + p.title}>Read case study <ArrowUpRight size={16}/></a></article>)}</div></section>
      <section id="contact" className="section contact"><h2>Let's connect.</h2><p>View projects and professional profile.</p><div className="actions"><a className="primary" href={profile.linkedin}><Linkedin size={18}/> LinkedIn</a><a className="secondary" href={profile.github}><Github size={18}/> GitHub</a></div></section>
    </main><footer className="shell footer">© {new Date().getFullYear()} Clayton Pereira</footer></>;
}
