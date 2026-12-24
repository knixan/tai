import { bildUrl } from '../data/bilder'

// Tillfällig logga: T:ets tak är en skivstång. Ersätts av src/bilder/logga.svg (eller .png) när den finns.
export default function Logga() {
  const url = bildUrl('logga-cerise') ?? bildUrl('logga')
  if (url) return <img className="logga" src={url} alt="Ta i!" />
  return (
    <svg className="logga" viewBox="0 0 178 74" role="img" aria-label="Ta i!">
      <g fill="#fff">
        <rect x="0" y="17" width="84" height="7" rx="2" /><rect x="35" y="17" width="14" height="55" />
        <text x="86" y="72" className="logga-text">a i!</text>
      </g>
      <g fill="var(--cerise)">
        <rect x="5" y="6" width="7" height="29" rx="2" /><rect x="14" y="0" width="9" height="41" rx="2" />
        <rect x="61" y="0" width="9" height="41" rx="2" /><rect x="72" y="6" width="7" height="29" rx="2" />
      </g>
    </svg>
  )
}
