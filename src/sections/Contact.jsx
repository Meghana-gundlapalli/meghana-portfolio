import me from '../data/personalInfo'
import Section from '../components/Section'
import Socials from '../components/Socials'
import ResumeButton from '../components/ResumeButton'
export default function Contact() {
  return <Section id="contact" title="Contact">
    <p>I am looking for Java Backend Developer internships and Software Engineer placements.</p>
    <ul className="contact">
      <li><a className="card" href={`mailto:${me.email}`}><strong>Email</strong><span>{me.email}</span></a></li>
      <li><a className="card" href={me.phoneHref}><strong>Phone</strong><span>{me.phone}</span></a></li>
    </ul>
    <div className="actions"><ResumeButton className="btn" /></div>
    <Socials labels />
  </Section>
}
