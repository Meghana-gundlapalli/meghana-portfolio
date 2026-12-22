import links from '../data/socialLinks'
import ExtLink from './ExtLink'
const icons = {
  linkedin: <path fill="currentColor" d="M4 9h3.5v11H4zM5.75 3.5a2 2 0 110 4 2 2 0 010-4zM10 9h3.3v1.6c.6-1 1.9-1.9 3.6-1.9 3 0 3.6 2 3.6 4.600V20H17v-5.900c0-1.400 0-2.800-1.7-2.800s-1.800 1.3-1.800 2.700v6H10z"/>,
  github: <path fill="currentColor" d="M12 2a10 10 0 00-3.200 19.500c.5.1.7-.2.7-.5v-1.800c-2.800.6-3.400-1.200-3.400-1.200-.4-1.100-1.100-1.400-1.100-1.400-.9-.6.100-.6.100-.6 1 .1 1.500 1 1.500 1 .9 1.500 2.300 1.100 2.900.8.100-.6.300-1.100.600-1.300-2.200-.3-4.500-1.100-4.500-5 0-1.100.4-2 1-2.700-.1-.3-.4-1.300.1-2.700 0 0 .8-.3 2.700 1a9.400 9.400 0 015 0c1.900-1.300 2.700-1 2.700-1 .5 1.400.2 2.400.1 2.700.6.7 1 1.600 1 2.700 0 3.900-2.300 4.700-4.600 5 .4.3.700.9.700 1.900V21c0 .3.200.6.700.5A10 10 0 0012 2z"/>,
  leetcode: <path fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" d="M13 4l-7 7a4 4 0 000 5.500l2.500 2.500a4 4 0 005.500 0l2-2M10 13h10M10 7.500a4 4 0 014 .5l2 2"/>
}
export default function Socials({ labels }) {
  return <div className="socials">{links.map(l =>
    <ExtLink key={l.name} href={l.url} aria-label={l.name} title={l.name} className="social">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">{icons[l.icon]}</svg>
      {labels && <span>{l.name}</span>}
    </ExtLink>)}</div>
}
