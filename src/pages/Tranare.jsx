import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Knapp, Rubrik, Sidhuvud } from '../components/Bas'
import Bild from '../components/Bild'
import Dagar from '../components/Dagar'
import { TJANSTER, TRANARE, hittaTranare, ptTider } from '../data/tranare'
import { DROPIN_PT, PRIS_KOST } from '../data/medlemskap'
import { datumLang, kommandeDagar, kr, manadsnamn } from '../lib/datum'
import { useMedlem } from '../state/Medlem'

export default function Tranare() {
  const [sok, setSok] = useSearchParams()
  const bokaId = sok.get('boka')
  const vald = hittaTranare(bokaId) ?? TRANARE[0]
  const panel = useRef()
  useEffect(() => { if (bokaId) panel.current?.scrollIntoView() }, [bokaId])
  const valj = (id) => {
    if (id === bokaId) panel.current?.scrollIntoView()
    setSok({ boka: id }, { preventScrollReset: true })
  }

  return (
    <>
      <Sidhuvud rad1="Träna med" rad2="någon som kan">Tre personliga tränare och en kostspecialist. Välj den som passar dig och boka en tid.</Sidhuvud>
      <section className="mitt tranarlista">
        {TRANARE.map((t) => (
          <article key={t.id} className="tranare neon">
            <Bild namn={t.bild} motiv={t.motiv} alt={t.namn} fokus={t.fokus} />
            <div>
              <h2>{t.namn}</h2><p className="tranare-roll">{t.roll}</p><p>{t.om}</p>
              <ul className="punkter">{t.passar.map((p) => <li key={p}>{p}</li>)}</ul>
              <Knapp variant="linje" onClick={() => valj(t.id)}>Boka {t.namn.split(' ')[0]}</Knapp>
            </div>
          </article>
        ))}
      </section>
      <section className="sektion band-gron" id="boka" ref={panel}>
        <div className="mitt"><Rubrik rad1="Boka" rad2={TJANSTER[vald.typ].titel} /><Bokning key={vald.id} t={vald} valj={valj} /></div>
      </section>
    </>
  )
}

function Bokning({ t, valj }) {
  const dagar = kommandeDagar(14)
  const { medlem, plan, kvar, kostnad, krock, boka, arBokad } = useMedlem()
  const [dag, setDag] = useState(dagar[1])
  const [tid, setTid] = useState(null)
  const [klar, setKlar] = useState(null)
  const tider = ptTider(t.id, dag)
  const tjanst = TJANSTER[t.typ]
  const pris = kostnad(t.typ, dag)
  const fornamn = t.namn.split(' ')[0]
  const id = `${t.typ}-${t.id}-${dag}-${tid}`

  if (klar) return (
    <div className="kvitto">
      <h3>Klart! {fornamn} väntar på dig.</h3>
      <p>{datumLang(klar.datum)} kl. {klar.tid}. {tjanst.motes}</p>
      <div className="knappar"><Knapp to="/mina-sidor">Se dina bokningar</Knapp><Knapp variant="linje" onClick={() => { setKlar(null); setTid(null) }}>Boka en tid till</Knapp></div>
    </div>
  )

  return (
    <div className="ptbokning">
      <div>
        <h3>Person</h3>
        <div className="filter" role="group" aria-label="Välj person">
          {TRANARE.map((x) => <button key={x.id} type="button" aria-pressed={x.id === t.id} onClick={() => valj(x.id)}>{x.namn}{x.typ === 'kost' && ', kost'}</button>)}
        </div>
        <h3>Dag</h3>
        <Dagar dagar={dagar} vald={dag} valj={(d) => { setDag(d); setTid(null) }} />
        <h3>Tid</h3>
        <div className="tider" role="group" aria-label="Välj tid">
          {tider.map((x) => <button key={x.tid} type="button" disabled={!x.ledig || arBokad(`${t.typ}-${t.id}-${dag}-${x.tid}`)} aria-pressed={x.tid === tid} onClick={() => setTid(x.tid)}>{x.tid}</button>)}
          {!tider.some((x) => x.ledig) && <p className="tomt">Inga lediga tider den här dagen. Prova en annan dag.</p>}
        </div>
      </div>
      <aside className="sammanfattning">
        <h3>Din bokning</h3>
        <dl className="fakta">
          <div><dt>{t.typ === 'kost' ? t.roll : 'Tränare'}</dt><dd>{t.namn}</dd></div>
          <div><dt>Längd</dt><dd>{tjanst.min} min</dd></div>
          <div><dt>Dag</dt><dd>{datumLang(dag)}</dd></div>
          <div><dt>Tid</dt><dd>{tid ?? 'Välj en tid'}</dd></div>
        </dl>
        {!medlem ? (
          <>
            <p className="besked">Logga in för att boka. {t.typ === 'kost' ? `Kostrådgivning kostar ${kr(PRIS_KOST)} per gång.` : `Med Exklusiv ingår två tillfällen i månaden, annars kostar det ${kr(DROPIN_PT)}.`}</p>
            <Knapp to="/logga-in" state={{ till: `/tranare?boka=${t.id}` }}>Logga in och boka</Knapp>
          </>
        ) : (
          <>
            <p className="besked">{pris === 0
              ? `Ingår i ${plan.namn}. Du har ${kvar('pt', dag)} av ${plan.ptPerManad} kvar i ${manadsnamn(dag)}.`
              : t.typ === 'kost' ? `Kostrådgivning kostar ${kr(pris)} per gång, oavsett medlemskap.`
              : plan.ptPerManad ? `Du har använt dina tillfällen för ${manadsnamn(dag)}. Den här tiden kostar ${kr(pris)}.`
              : `Personlig träning ingår inte i ${plan.namn}. Den här tiden kostar ${kr(pris)}.`}</p>
            {tid && krock(dag, tid) && <p className="besked besked-fel">Du har redan en bokning den här tiden.</p>}
            <Knapp disabled={!tid || !!krock(dag, tid)} onClick={() => {
              boka({ id, typ: t.typ, titel: tjanst.titel, datum: dag, tid, min: tjanst.min, plats: tjanst.plats, med: t.namn })
              setKlar({ datum: dag, tid })
            }}>{!tid ? 'Välj en tid' : pris ? `Boka för ${kr(pris)}` : 'Boka tiden'}</Knapp>
          </>
        )}
      </aside>
    </div>
  )
}
