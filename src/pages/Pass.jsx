import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Rubrik, Sidhuvud } from '../components/Bas'
import Bild from '../components/Bild'
import Dagar from '../components/Dagar'
import PassDialog from '../components/PassDialog'
import PassRad from '../components/PassRad'
import { PASSTYPER, hittaPass, schemaFor } from '../data/pass'
import { datumLang, kommandeDagar } from '../lib/datum'

export default function Pass() {
  const dagar = kommandeDagar(14)
  const [sok, setSok] = useSearchParams()
  const typ = hittaPass(sok.get('typ'))?.id ?? 'alla'
  const [pass, setPass] = useState(null)
  const filtrera = (id) => setSok(id === 'alla' ? {} : { typ: id }, { replace: true, preventScrollReset: true })

  const passar = (p) => typ === 'alla' || p.passId === typ
  // Bara pass som går att boka. Sidan öppnar på första dagen som har något kvar.
  const kvarPa = (d) => schemaFor(d).filter((p) => !p.passerat && passar(p))
  const [dag, setDag] = useState(() => dagar.find((d) => kvarPa(d).length) ?? dagar[0])
  const lista = kvarPa(dag)
  const nasta = dagar.find((d) => d > dag && kvarPa(d).length)

  return (
    <>
      <Sidhuvud kompakt rad1="Boka" rad2="ditt pass">Välj dag, tryck på passet och ta din plats.</Sidhuvud>
      <section className="mitt schema">
        <div className="filter" role="group" aria-label="Filtrera på pass">
          {[{ id: 'alla', namn: 'Alla pass' }, ...PASSTYPER].map((p) => (
            <button key={p.id} type="button" aria-pressed={typ === p.id} onClick={() => filtrera(p.id)}>{p.namn}</button>
          ))}
        </div>
        <Dagar dagar={dagar} vald={dag} valj={setDag} />
        <h2 className="passdag">{datumLang(dag)}</h2>
        <div className="passlista">
          {lista.map((p) => <PassRad key={p.id} pass={p} valj={setPass} />)}
          {!lista.length && (
            <p className="tomt">{typ === 'alla' ? 'Inga fler pass den här dagen.' : `Inget ${hittaPass(typ).namn}-pass kvar den här dagen.`}{' '}
              {nasta && <button type="button" className="textknapp" onClick={() => setDag(nasta)}>Visa nästa, {datumLang(nasta).toLowerCase()}</button>}
            </p>
          )}
        </div>
      </section>
      <section className="mitt sektion">
        <Rubrik rad1="Sex pass," rad2="sex sätt att ta i" />
        <div className="kortrad kortrad-3">
          {PASSTYPER.map((p) => (
            <article key={p.id} className="kort neon">
              <Bild namn={p.bild} motiv={p.motiv} alt={p.namn} />
              <div className="kort-text"><h3>{p.namn}</h3><p>{p.om}</p><p className="kort-fakta">{p.min} min, {p.niva.toLowerCase()}</p></div>
            </article>
          ))}
        </div>
      </section>
      <PassDialog pass={pass} stang={() => setPass(null)} />
    </>
  )
}
