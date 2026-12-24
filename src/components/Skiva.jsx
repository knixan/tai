import { useId } from 'react'

// Viktskivan är sidans signatur: hero, upplåsning och loggans former bygger på den.
export default function Skiva({ farg = 'cerise', vikt = '25', enhet = 'KG', text = 'TA I! · KUNGSVÄGEN 5 · MJÖLBY · ', className = '' }) {
  const id = useId().replace(/\W/g, '')
  return (
    <svg className={`skiva skiva-${farg} ${className}`} viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className="stopp-ljus" />
          <stop offset="1" className="stopp-mork" />
        </linearGradient>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2f4f0" />
          <stop offset=".5" stopColor="#8d9488" />
          <stop offset="1" stopColor="#3f4a42" />
        </linearGradient>
        <path id={`t${id}`} d="M200 60a140 140 0 1 1-.01 0" />
      </defs>
      <circle cx="200" cy="200" r="198" fill="#04100a" />
      <circle cx="200" cy="200" r="192" fill={`url(#g${id})`} />
      <circle cx="200" cy="200" r="176" fill="none" stroke="#000" strokeOpacity=".28" strokeWidth="3" />
      <g className="skiva-text">
        <text><textPath href={`#t${id}`} textLength="872">{text.repeat(2)}</textPath></text>
      </g>
      <circle cx="200" cy="200" r="124" fill="#000" fillOpacity=".24" />
      <circle cx="200" cy="200" r="118" fill={`url(#g${id})`} />
      <text className="skiva-vikt" x="200" y="128" textAnchor="middle">{vikt}</text>
      <text className="skiva-kg" x="200" y="306" textAnchor="middle">{enhet}</text>
      <circle cx="200" cy="200" r="60" fill="#04100a" fillOpacity=".5" />
      <circle cx="200" cy="200" r="55" fill={`url(#s${id})`} />
      <circle cx="200" cy="200" r="36" fill="#1a241d" />
      <circle cx="200" cy="200" r="31" fill={`url(#s${id})`} />
      <circle cx="200" cy="200" r="9" fill="#1a241d" />
      <path d="M38 142A172 172 0 0 1 142 38" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
