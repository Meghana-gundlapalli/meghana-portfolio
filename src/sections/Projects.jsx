import projects from '../data/projects'
import Section from '../components/Section'
import ExtLink from '../components/ExtLink'
export default function Projects() {
  return <Section id="projects" title="Projects"><div className="grid">{projects.map(p =>
    <article className="card project" key={p.title}>
      <h3>{p.title}</h3><p className="role">{p.subtitle}</p><p>{p.description}</p>
      <ul className="features">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
      <ul className="tags">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
      <ExtLink className="btn" href={p.demo}>Watch Demo<span className="sr"> of {p.title}</span></ExtLink>
    </article>)}</div></Section>
}
