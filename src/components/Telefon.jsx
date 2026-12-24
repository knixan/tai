import { useMedlem } from '../state/Medlem'
import { nastaPass } from '../data/pass'
import { datumLang } from '../lib/datum'
import LasUpp from './LasUpp'
import Logga from './Logga'

export default function Telefon() {
  const { medlem } = useMedlem()
  const [p] = nastaPass(1)
  const kl = new Date().toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })
  return (
    <div className="telefon">
      <div className="telefon-skarm">
        <div className="telefon-status"><span>{kl}</span><i /><span>5G</span></div>
        <div className="telefon-topp"><Logga /><span>Hej {medlem ? medlem.namn.split(' ')[0] : 'Elin'}!</span></div>
        <LasUpp />
        <div className="telefon-kort"><span>Nästa pass på gymmet</span><b>{p.typ.namn}</b><span>{datumLang(p.datum)} {p.tid}</span></div>
      </div>
    </div>
  )
}
