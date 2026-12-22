import { useState } from 'react'
const links = ['Home', 'About', 'Skills', 'Projects', 'Achievements', 'Certifications', 'Contact']
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="nav"><nav className="wrap">
    <a href="#home" className="brand">Gundlapalli Meghana</a>
    <button className="menu" aria-expanded={open} aria-controls="navlinks" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <ul id="navlinks" className={open ? 'open' : ''}>{links.map(l =>
      <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>)}</ul>
  </nav></header>
}
