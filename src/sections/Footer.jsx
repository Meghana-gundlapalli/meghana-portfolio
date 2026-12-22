import me from '../data/personalInfo'
export default function Footer() {
  return <footer><div className="wrap">© {new Date().getFullYear()} {me.name}. <a href="#home">Back to top</a></div></footer>
}
