import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Knapp, Rubrik, Sidhuvud, Slutband } from '../components/Bas'
import Bild from '../components/Bild'
import { LOKALER } from '../data/lokaler'

const GALLERI = [['galleri-entre', 'Entrén på Kungsvägen 5', 'lokal'], ['galleri-omkladning', 'Omklädningsrum med dusch och skåp', 'lokal'], ['galleri-hang', 'Hänget, med kaffe efter passet', 'lokal']]

export default function Gymmet() {
  const { hash } = useLocation()
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView() }, [hash])
  return (
    <>
      <Sidhuvud rad1="Plats att" rad2="ta i">Fyra ytor för fyra sorters träning, alla öppna dygnet runt på Kungsvägen 5.</Sidhuvud>
      <div className="mitt">
        {LOKALER.map((l) => (
          <section key={l.id} id={l.id} className="lokal">
            <Bild namn={l.bild} motiv={l.motiv} alt={l.namn} className="neon" />
            <div>
              <h2>{l.namn}</h2>
              <p>{l.text}</p>
              <ul className="punkter">{l.punkter.map((p) => <li key={p}>{p}</li>)}</ul>
              {(l.id === 'spinning' || l.id === '360') && <Knapp to={`/pass?typ=${l.id}`} variant="linje">Se passen</Knapp>}
            </div>
          </section>
        ))}
      </div>
      <section className="mitt sektion">
        <Rubrik rad1="Resten av" rad2="huset" />
        <div className="kortrad kortrad-3">
          {GALLERI.map(([namn, text, motiv]) => (
            <figure key={namn} className="kort neon"><Bild namn={namn} motiv={motiv} alt={text} /><figcaption className="kort-text">{text}</figcaption></figure>
          ))}
        </div>
      </section>
      <Slutband>Vi ses på Kungsvägen 5</Slutband>
    </>
  )
}
