import { useEffect, useRef, useState } from 'react'
import Skiva from './Skiva'

const HALL_MS = 1100
const OPPEN_S = 6

// Håll in viktskivan för att låsa upp. Tangentbord och skärmläsare räcker det att aktivera knappen.
export default function LasUpp() {
  const [lage, setLage] = useState('last') // last | haller | oppen
  const [sek, setSek] = useState(0)
  const timer = useRef()

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (lage !== 'oppen') return
    const t = setTimeout(() => (sek > 1 ? setSek(sek - 1) : setLage('last')), 1000)
    return () => clearTimeout(t)
  }, [lage, sek])

  const lasUpp = () => { setSek(OPPEN_S); setLage('oppen') }
  const borja = () => {
    if (lage !== 'last') return
    setLage('haller')
    timer.current = setTimeout(lasUpp, HALL_MS)
  }
  const slapp = () => {
    clearTimeout(timer.current)
    setLage((l) => (l === 'haller' ? 'last' : l))
  }

  return (
    <div className={`lasupp lasupp-${lage}`} style={{ '--hall': `${HALL_MS}ms` }}>
      <button
        type="button"
        aria-label="Lås upp dörren"
        onPointerDown={borja} onPointerUp={slapp} onPointerLeave={slapp} onPointerCancel={slapp}
        onContextMenu={(e) => e.preventDefault()}
        onClick={(e) => e.detail === 0 && lage === 'last' && lasUpp()}
      >
        <Skiva farg={lage === 'oppen' ? 'gron' : 'cerise'} vikt={lage === 'oppen' ? sek : '24/7'} enhet={lage === 'oppen' ? 'SEK' : ''} text="KUNGSVÄGEN 5 · MJÖLBY · TA I! · " />
        <svg className="lasupp-ring" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="194" pathLength="1" /></svg>
      </button>
      <p role="status">
        <strong>{lage === 'oppen' ? 'Dörren är upplåst' : lage === 'haller' ? 'Håll kvar …' : 'Håll in för att låsa upp'}</strong>
        <span>{lage === 'oppen' ? 'Kliv in och ta i!' : 'Entrén, Kungsvägen 5'}</span>
      </p>
    </div>
  )
}
