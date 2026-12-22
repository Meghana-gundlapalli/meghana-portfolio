import me from '../data/personalInfo'
import Socials from '../components/Socials'
import Photo from '../components/Photo'
import ResumeButton from '../components/ResumeButton'
export default function Hero() {
  return <section id="home" className="hero"><div className="wrap">
    <div className="intro">
      <p className="muted">{me.hello}</p>
      <h1>{me.name}</h1>
      <p className="role">{me.title}</p>
      <p className="lead">{me.intro}</p>
      <div className="actions"><a className="btn" href="#projects">View My Projects</a><ResumeButton /></div>
      <Socials />
    </div>
    <Photo />
  </div></section>
}
