import items from '../data/certificates'
import Section from '../components/Section'
import Preview from '../components/Preview'
import ExtLink from '../components/ExtLink'
export default function Certifications() {
  return <Section id="certifications" title="Certifications"><div className="grid">{items.map(c =>
    <article className={c.highlight ? 'card star' : 'card'} key={c.title}><Preview url={c.url} title={c.title} />
      <h3>{c.title}</h3><p className="muted">{c.issuer}</p>
      {c.highlight && <p className="badge">{c.highlight}</p>}
      <ExtLink className="btn ghost" href={c.url}>View Certificate<span className="sr">: {c.title}</span></ExtLink></article>)}</div></Section>
}
