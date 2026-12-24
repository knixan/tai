import { useMedlem } from '../state/Medlem'
import Motiv from './Motiv'

export default function PassRad({ pass, valj }) {
  const { arBokad } = useMedlem()
  const bokad = arBokad(pass.id)
  const kvar = pass.typ.platser - pass.bokade
  const [klass, status] = bokad ? ['bokad', 'Du är bokad']
    : kvar === 0 ? ['full', 'Fullbokat']
    : kvar < 4 ? ['fa', kvar === 1 ? '1 plats kvar' : `${kvar} platser kvar`]
    : ['ledig', `${kvar} platser kvar`]
  return (
    <button type="button" className={`passrad neon ${klass}`} onClick={() => valj(pass)}>
      <time>{pass.tid}</time>
      <span className="passrad-ikon"><Motiv namn={pass.typ.motiv} /></span>
      <span className="passrad-namn"><b>{pass.typ.namn}</b><span>{pass.typ.min} min med {pass.ledare}, {pass.typ.sal}</span></span>
      <span className="passrad-status"><i style={{ '--fyllt': pass.bokade / pass.typ.platser }} />{status}</span>
      <span className="passrad-val">{bokad ? 'Visa' : kvar === 0 ? 'Se pass' : 'Boka'}</span>
    </button>
  )
}
