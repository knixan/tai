import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Glod, Knapp } from '../components/Bas'
import Skiva from '../components/Skiva'
import { MEDLEMSKAP } from '../data/medlemskap'
import { useMedlem } from '../state/Medlem'

export default function LoggaIn() {
  const { medlem, loggaIn } = useMedlem()
  const [planId, setPlanId] = useState('exklusiv')
  const [laddar, setLaddar] = useState(false)
  const navigera = useNavigate()
  const till = useLocation().state?.till ?? '/mina-sidor'
  if (medlem && !laddar) return <Navigate to={till} replace />

  const skicka = (e) => {
    e.preventDefault()
    if (laddar) return
    setLaddar(true)
    setTimeout(() => { loggaIn(planId); navigera(till, { replace: true }) }, 700)
  }

  return (
    <section className={`inlogg ${laddar ? 'laddar' : ''}`}>
      <Glod />
      <div className="mitt inlogg-galler">
        <form onSubmit={skicka} className="inlogg-kort neon">
          <h1>Välkommen <em>tillbaka</em></h1>
          <label className="falt"><span>E-post</span><input id="epost" type="email" defaultValue="elin@tai.example" autoComplete="off" required /></label>
          <label className="falt"><span>Lösenord</span><input id="losen" type="password" defaultValue="prototyp" autoComplete="off" required /></label>
          <fieldset className="demo-val">
            <legend>Demo: vilket medlemskap ska kontot ha?</legend>
            <div className="filter">{MEDLEMSKAP.map((p) => <button key={p.id} type="button" aria-pressed={p.id === planId} onClick={() => setPlanId(p.id)}>{p.namn}</button>)}</div>
          </fieldset>
          <Knapp type="submit" disabled={laddar}>{laddar ? 'Loggar in …' : 'Logga in'}</Knapp>
          <p className="finstilt">Inte medlem än? <Link to="/bli-medlem">Bli medlem</Link></p>
        </form>
        <Skiva />
      </div>
    </section>
  )
}
