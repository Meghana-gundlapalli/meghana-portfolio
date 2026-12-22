import me from '../data/personalInfo'
import Section from '../components/Section'
export default function About() {
  const e = me.education
  return <Section id="about" title="About me"><div className="split">
    <div>{me.about.map(p => <p key={p}>{p}</p>)}</div>
    <div className="card"><h3>{e.degree}</h3><p>{e.college}</p><p className="muted">{e.status}</p></div>
  </div></Section>
}
