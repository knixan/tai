import { Link } from 'react-router-dom'
import { BELAGGNING, folkNiva } from '../data/lokaler'
import { nastaPass } from '../data/pass'
import { datumLang } from '../lib/datum'
import Motiv from './Motiv'

// Fast rad under heron: läget just nu, nästa pass och provträning
export default function Snabbrad() {
  const procent = BELAGGNING[new Date().getHours()]
  const [p] = nastaPass(1)
  return (
    <section className="snabbrad" aria-label="Just nu på Ta i!">
      <ul className="mitt">
        <li>
          <div>
            <span className="matare" style={{ '--fyllt': procent / 100 }} aria-hidden="true"><i /><i /><i /><i /><i /></span>
            <span><b>{folkNiva(procent)}</b><span>Cirka {procent} % fullt i gymmet</span></span>
          </div>
        </li>
        <li>
          <Link to="/pass">
            <Motiv namn={p.typ.motiv} />
            <span><b>Nästa: {p.typ.namn}</b><span>{datumLang(p.datum)} kl. {p.tid}</span></span>
          </Link>
        </li>
        <li>
          <Link to="/provtraning">
            <Motiv namn="hantel" />
            <span><b>Provträna gratis</b><span>Boka ett första besök</span></span>
          </Link>
        </li>
      </ul>
    </section>
  )
}
