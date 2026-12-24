import { useId } from 'react'
import { MEDLEMSKAP, hittaPlan } from '../data/medlemskap'
import Skiva from './Skiva'

const VIKT = { basic: '10', premium: '15', exklusiv: '25' }

export default function PlanValjare({ vald, valj, children }) {
  const namn = useId()
  const plan = hittaPlan(vald)
  return (
    <div className="planer">
      <fieldset>
        <legend className="dold">Välj medlemskap</legend>
        {MEDLEMSKAP.map((p) => (
          <label key={p.id} className="plan neon">
            <input type="radio" name={namn} value={p.id} checked={p.id === vald} onChange={() => valj(p.id)} />
            <span className="plan-namn">{p.namn}</span>
            <span className="plan-kort">{p.kort}</span>
            <span className="plan-pris"><b>{p.pris}</b> kr/mån</span>
          </label>
        ))}
      </fieldset>
      <div className="plan-detalj" key={plan.id}>
        <div>
          <h3>{plan.namn}</h3>
          <p>{plan.passar}</p>
          <ul>{plan.ingar.map((r) => <li key={r}>{r}</li>)}</ul>
          {plan.varde && <p className="plan-varde">{plan.varde}</p>}
          {children}
        </div>
        <Skiva vikt={VIKT[plan.id]} farg={plan.id === 'exklusiv' ? 'cerise' : plan.id === 'premium' ? 'gron' : 'mork'} />
      </div>
    </div>
  )
}
