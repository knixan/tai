import { useState } from 'react'
import { Knapp, Sidhuvud } from '../components/Bas'
import Dagar from '../components/Dagar'
import { datumLang, harPasserat, kommandeDagar } from '../lib/datum'

const TIDER = ['07:00', '10:00', '12:00', '16:00', '18:00', '20:00']

export default function Provtraning() {
  const dagar = kommandeDagar(7)
  const [dag, setDag] = useState(dagar[1])
  const [tid, setTid] = useState(null)
  const [uppg, setUppg] = useState({ namn: '', mobil: '' })
  const [klar, setKlar] = useState(false)
  const andra = (e) => setUppg({ ...uppg, [e.target.name]: e.target.value })

  return (
    <>
      <Sidhuvud kompakt rad1="Provträna" rad2="gratis">Kom en timme, testa allt och ställ dina frågor. Någon ur teamet möter dig i entrén.</Sidhuvud>
      <section className="mitt registrera">
        {klar ? (
          <div className="kvitto" role="status">
            <h2>Välkommen, {uppg.namn.trim().split(' ')[0]}!</h2>
            <p>{datumLang(dag)} kl. {tid} på Kungsvägen 5. Ta med inneskor och en vattenflaska.</p>
            <div className="knappar"><Knapp to="/gymmet">Se lokalerna</Knapp><Knapp to="/medlemskap" variant="linje">Jämför medlemskap</Knapp></div>
          </div>
        ) : (
          <form className="ptbokning" onSubmit={(e) => { e.preventDefault(); if (tid && uppg.namn.trim()) setKlar(true) }}>
            <div>
              <h2 className="passdag">Dag</h2>
              <Dagar dagar={dagar} vald={dag} valj={(d) => { setDag(d); setTid(null) }} />
              <h2 className="passdag">Tid</h2>
              <div className="tider" role="group" aria-label="Välj tid">
                {TIDER.map((t) => <button key={t} type="button" disabled={harPasserat(dag, t)} aria-pressed={t === tid} onClick={() => setTid(t)}>{t}</button>)}
              </div>
            </div>
            <aside className="sammanfattning">
              <h2 className="passdag">Ditt besök</h2>
              <p>{datumLang(dag)}{tid ? ` kl. ${tid}` : ', välj en tid'}</p>
              <label className="falt"><span>Namn</span><input id="prov-namn" name="namn" required pattern=".*\S.*" autoComplete="name" value={uppg.namn} onChange={andra} /></label>
              <label className="falt"><span>Mobilnummer</span><input id="prov-mobil" name="mobil" type="tel" required pattern="[0-9+ \-]{7,}" title="Minst 7 siffror" autoComplete="tel" value={uppg.mobil} onChange={andra} /></label>
              <Knapp type="submit" disabled={!tid}>{tid ? 'Boka provträning' : 'Välj en tid'}</Knapp>
              <p className="finstilt">Det här är en prototyp, inget skickas.</p>
            </aside>
          </form>
        )}
      </section>
    </>
  )
}
