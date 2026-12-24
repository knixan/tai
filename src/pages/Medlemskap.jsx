import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Knapp, Rubrik, Sidhuvud } from '../components/Bas'
import PlanValjare from '../components/PlanValjare'
import { DROPIN_PASS, DROPIN_PT, MEDLEMSKAP, PRIS_KOST } from '../data/medlemskap'
import { kr } from '../lib/datum'
import { useMedlem } from '../state/Medlem'

const RADER = [
  ['Gym dygnet runt', () => 'Ja'],
  ['Lås upp med mobilen', () => 'Ja'],
  ['Gruppass', (p) => (p.passPerManad === Infinity ? 'Obegränsat' : p.passPerManad ? `${p.passPerManad} i månaden` : `${kr(DROPIN_PASS)} per pass`)],
  ['Personlig tränare', (p) => (p.ptPerManad ? `${p.ptPerManad} gånger i månaden` : `${kr(DROPIN_PT)} per gång`)],
  ['Kostrådgivning', () => `${kr(PRIS_KOST)} per gång`],
  ['Pris per månad', (p) => kr(p.pris)],
]

const FRAGOR = [
  ['Kan jag prova innan jag blir medlem?', <>Ja, första besöket är gratis. <Link to="/provtraning">Boka provträning</Link></>],
  ['Kan jag byta medlemskap?', 'Ja, du byter själv på Mina sidor. Det nya medlemskapet gäller direkt.'],
  ['Vad händer om jag inte använder mitt pass?', 'Passet i Premium gäller under kalendermånaden och sparas inte till nästa.'],
  ['Måste jag ha appen för att komma in?', 'Ja, du låser upp dörren med mobilen. Det fungerar dygnet runt, alla dagar.'],
]

export default function Medlemskap() {
  const { medlem, plan, bytPlan } = useMedlem()
  const [vald, setVald] = useState(plan?.id ?? 'premium')
  return (
    <>
      <Sidhuvud kompakt rad1="Tre medlemskap," rad2="samma dörr">Alla får träna dygnet runt. Skillnaden är hur mycket pass och tränare du vill ha.</Sidhuvud>
      <section className="mitt">
        <PlanValjare vald={vald} valj={setVald}>
          {!medlem ? <Knapp to={`/bli-medlem?plan=${vald}`}>Välj medlemskapet</Knapp>
            : vald === plan.id ? <p className="besked besked-ok">Det här är ditt medlemskap.</p>
            : <Knapp onClick={() => bytPlan(vald)}>Byt till det här</Knapp>}
        </PlanValjare>
      </section>
      <section className="mitt sektion">
        <Rubrik rad1="Jämför" rad2="sida vid sida" />
        <div className="tabell">
          <table role="table">
            <thead role="rowgroup"><tr role="row"><td />{MEDLEMSKAP.map((p) => <th key={p.id} scope="col" role="columnheader" className={p.id === vald ? 'vald' : ''}>{p.namn}</th>)}</tr></thead>
            <tbody role="rowgroup">{RADER.map(([namn, varde]) => (
              <tr key={namn} role="row"><th scope="row" role="rowheader">{namn}</th>{MEDLEMSKAP.map((p) => <td key={p.id} role="cell" className={p.id === vald ? 'vald' : ''}>{varde(p)}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
      </section>
      <section className="mitt sektion delad">
        <Rubrik rad1="Bra att" rad2="veta" />
        <div className="fragor">{FRAGOR.map(([f, s]) => <details key={f}><summary>{f}</summary><p>{s}</p></details>)}</div>
      </section>
    </>
  )
}
