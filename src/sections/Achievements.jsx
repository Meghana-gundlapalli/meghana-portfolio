import items from '../data/achievements'
import Section from '../components/Section'
import Preview from '../components/Preview'
import ExtLink from '../components/ExtLink'
export default function Achievements() {
  return <Section id="achievements" title="Achievements & Coding Journey"><div className="grid">{items.map(a =>
    <article className="card" key={a.title}><Preview url={a.url} title={a.title} />
      <h3>{a.title}</h3><p className="muted">{a.note}</p>
      <ExtLink className="btn ghost" href={a.url}>View {a.title}</ExtLink></article>)}</div></Section>
}
