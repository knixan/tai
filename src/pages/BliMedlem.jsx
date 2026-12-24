import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Knapp, Sidhuvud } from '../components/Bas'
import PlanValjare from '../components/PlanValjare'
import { hittaPlan } from '../data/medlemskap'
import { kr } from '../lib/datum'
import { useMedlem } from '../state/Medlem'

const STEG = ['Medlemskap', 'Uppgifter', 'Betalning', 'Klart']
const BETALNING = [['autogiro', 'Autogiro', 'Dras den 27:e varje månad'], ['kort', 'Kort', 'Dras automatiskt varje månad'], ['swish', 'Swish', 'Du godkänner varje månad']]

export default function BliMedlem() {
  const [sok] = useSearchParams()
  const { bliMedlem } = useMedlem()
  const fran = hittaPlan(sok.get('plan'))
  const [steg, setSteg] = useState(fran ? 1 : 0)
  const [planId, setPlanId] = useState(fran?.id ?? 'premium')
  const [uppg, setUppg] = useState({ namn: '', epost: '', mobil: '' })
  const [betal, setBetal] = useState('autogiro')
  const plan = hittaPlan(planId)
  const topp = useRef()
  const forsta = useRef(true)

  useEffect(() => {
    if (forsta.current) { forsta.current = false; return }
    topp.current?.scrollIntoView({ block: 'start' })
    topp.current?.focus({ preventScroll: true })
  }, [steg])

  const falt = (namn, etikett, rest) => (
    <label className="falt"><span>{etikett}</span>
      <input id={`falt-${namn}`} name={namn} required value={uppg[namn]} onChange={(e) => setUppg({ ...uppg, [namn]: e.target.value })} {...rest} />
    </label>
  )

  return (
    <>
      <Sidhuvud kompakt rad1="Bli" rad2="medlem">Tre korta steg, sedan kan du låsa upp dörren.</Sidhuvud>
      <section className="mitt registrera" ref={topp} tabIndex={-1} aria-label={`Steg ${steg + 1} av 4: ${STEG[steg]}`}>
        <ol className="steg">{STEG.map((s, i) => <li key={s} className={i < steg ? 'gjort' : ''} aria-current={i === steg ? 'step' : undefined}>{s}</li>)}</ol>

        {steg === 0 && <PlanValjare vald={planId} valj={setPlanId}><Knapp onClick={() => setSteg(1)}>Fortsätt med {plan.namn}</Knapp></PlanValjare>}

        {(steg === 1 || steg === 2) && (
          <div className="reg-galler">
            {steg === 1 ? (
              <form onSubmit={(e) => { e.preventDefault(); if (uppg.namn.trim()) setSteg(2) }}>
                <h2>Dina uppgifter</h2>
                {falt('namn', 'För- och efternamn', { autoComplete: 'name', pattern: '.*\\S.*' })}
                {falt('epost', 'E-post', { type: 'email', autoComplete: 'email' })}
                {falt('mobil', 'Mobilnummer (det blir din nyckel)', { type: 'tel', autoComplete: 'tel', pattern: '[0-9+ \\-]{7,}', title: 'Minst 7 siffror' })}
                <p className="finstilt">Det här är en prototyp. Hitta gärna på uppgifter, inget skickas.</p>
                <div className="knappar"><Knapp type="submit">Till betalning</Knapp><Knapp variant="linje" onClick={() => setSteg(0)}>Tillbaka</Knapp></div>
              </form>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); bliMedlem(planId, uppg.namn.trim()); setSteg(3) }}>
                <h2>Hur vill du betala?</h2>
                <fieldset className="val"><legend className="dold">Betalsätt</legend>
                  {BETALNING.map(([id, namn, text]) => (
                    <label key={id} className="neon"><input type="radio" name="betalning" checked={betal === id} onChange={() => setBetal(id)} /><b>{namn}</b><span>{text}</span></label>
                  ))}
                </fieldset>
                <p className="finstilt">Inga pengar dras. Betalningen är bara på låtsas i prototypen.</p>
                <div className="knappar"><Knapp type="submit">Starta medlemskap</Knapp><Knapp variant="linje" onClick={() => setSteg(1)}>Tillbaka</Knapp></div>
              </form>
            )}
            <aside className="sammanfattning">
              <h3>{plan.namn}</h3>
              <p className="stort-pris"><b>{plan.pris}</b> kr/mån</p>
              <ul className="punkter">{plan.ingar.map((r) => <li key={r}>{r}</li>)}</ul>
              <button type="button" className="textknapp" onClick={() => setSteg(0)}>Byt medlemskap</button>
            </aside>
          </div>
        )}

        {steg === 3 && (
          <div className="kvitto">
            <h2>Välkommen, {uppg.namn.trim().split(' ')[0]}!</h2>
            <p>Du har {plan.namn} för {kr(plan.pris)} i månaden. Mobilen öppnar dörren från och med nu.</p>
            <div className="knappar"><Knapp to="/mina-sidor">Till Mina sidor</Knapp><Knapp to="/pass" variant="linje">Boka pass</Knapp></div>
          </div>
        )}
        {steg < 3 && <p className="finstilt">Redan medlem? <Link to="/logga-in">Logga in</Link></p>}
      </section>
    </>
  )
}
