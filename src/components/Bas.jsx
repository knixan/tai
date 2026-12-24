import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useMedlem } from '../state/Medlem'

export function Knapp({ to, variant = 'fylld', className = '', children, ...rest }) {
  const klass = `knapp knapp-${variant} ${className}`
  return to
    ? <Link to={to} className={klass} {...rest}><span>{children}</span></Link>
    : <button type="button" className={klass} {...rest}><span>{children}</span></button>
}

// Rubrik i två rader: vit + cerise, samma på alla sidor
export function Rubrik({ rad1, rad2, som: Tag = 'h2', children }) {
  return (
    <div className="rubrik">
      <Tag>{rad1} <em>{rad2}</em></Tag>
      {children && <p>{children}</p>}
    </div>
  )
}

export function Sidhuvud({ rad1, rad2, kompakt, children }) {
  return (
    <section className={`sidhuvud ${kompakt ? 'sidhuvud-kompakt' : ''}`}>
      <Glod />
      <div className="mitt"><Rubrik som="h1" rad1={rad1} rad2={rad2}>{children}</Rubrik></div>
    </section>
  )
}

// Pulserande neonbubblor i bakgrunden
export const Glod = () => <div className="glod" aria-hidden="true"><i /><i /></div>

export function Dialog({ oppen, stang, rubrik, children }) {
  const ref = useRef()
  useEffect(() => {
    const d = ref.current
    if (oppen && !d.open) d.showModal()
    if (!oppen && d.open) d.close()
  }, [oppen])
  return (
    <dialog ref={ref} onClose={stang} onClick={(e) => e.target === ref.current && stang()} aria-label={rubrik}>
      {oppen && (
        <div className="dialog-inre">
          <button type="button" className="dialog-stang" onClick={stang} aria-label="Stäng">×</button>
          {children}
        </div>
      )}
    </dialog>
  )
}

export function Slutband({ children }) {
  const { medlem } = useMedlem()
  return (
    <section className="slut">
      <div className="mitt">
        <h2>{children}</h2>
        <Knapp to={medlem ? '/pass' : '/bli-medlem'} variant="vit">{medlem ? 'Boka pass' : 'Bli medlem'}</Knapp>
      </div>
    </section>
  )
}
