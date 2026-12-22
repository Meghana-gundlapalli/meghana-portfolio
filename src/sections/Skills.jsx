import skills from '../data/skills'
import Section from '../components/Section'
export default function Skills() {
  return <Section id="skills" title="Technical skills"><div className="grid skills">{skills.map(s =>
    <div className="card" key={s.category}><h3>{s.category}</h3>
      <ul className="tags">{s.items.map(i => <li key={i}>{i}</li>)}</ul></div>)}</div></Section>
}
