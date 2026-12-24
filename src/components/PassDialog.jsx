import { Link } from 'react-router-dom'
import { passTillBokning, useMedlem } from '../state/Medlem'
import { datumLang, kr, manadsnamn } from '../lib/datum'
import { Dialog, Knapp } from './Bas'
import Bild from './Bild'

export default function PassDialog({ pass, stang }) {
  return (
    <Dialog oppen={!!pass} stang={stang} rubrik={pass ? `Boka ${pass.typ.namn}` : 'Boka pass'}>
      {pass && <Innehall pass={pass} stang={stang} />}
    </Dialog>
  )
}

function Innehall({ pass, stang }) {
  const { medlem, plan, kvar, kostnad, arBokad, krock, boka, avboka } = useMedlem()
  const { typ, datum, tid } = pass
  const full = pass.bokade >= typ.platser
  const bokad = arBokad(pass.id)
  const annan = krock(datum, tid)
  const pris = kostnad('pass', datum)

  return (
    <>
      <Bild namn={typ.bild} motiv={typ.motiv} alt="" className="dialog-bild" />
      <h2>{typ.namn}</h2>
      <p className="dialog-tid">{datumLang(datum)} kl. {tid}</p>
      <p>{typ.om}</p>
      <dl className="fakta">
        <div><dt>Längd</dt><dd>{typ.min} min</dd></div>
        <div><dt>Ledare</dt><dd>{pass.ledare}</dd></div>
        <div><dt>Plats</dt><dd>{typ.sal}</dd></div>
        <div><dt>Nivå</dt><dd>{typ.niva}</dd></div>
      </dl>
      {bokad ? (
        <>
          <p className="besked besked-ok">Du har en plats. Vi ses där!</p>
          <Knapp variant="linje" onClick={() => { avboka(pass.id); stang() }}>Avboka</Knapp>
        </>
      ) : full ? (
        <p className="besked">Passet är fullbokat. Välj gärna ett annat i schemat.</p>
      ) : !medlem ? (
        <>
          <p className="besked">Logga in för att boka din plats.</p>
          <div className="knappar">
            <Knapp to="/logga-in" state={{ till: '/pass' }}>Logga in</Knapp>
            <Knapp to="/bli-medlem" variant="linje">Bli medlem</Knapp>
          </div>
        </>
      ) : annan ? (
        <p className="besked">Du har redan bokat {annan.titel} den här tiden.</p>
      ) : (
        <>
          <p className="besked">
            {pris === 0
              ? kvar('pass', datum) === Infinity ? 'Ingår i Exklusiv.' : `Ingår i ${plan.namn}. Det här är ditt pass för ${manadsnamn(datum)}.`
              : <>{plan.passPerManad ? `Du har använt ditt pass för ${manadsnamn(datum)}.` : `Gruppass ingår inte i ${plan.namn}.`} Det här passet kostar {kr(pris)}. <Link to="/medlemskap">Jämför medlemskap</Link></>}
          </p>
          <Knapp onClick={() => { boka(passTillBokning(pass)); stang() }}>{pris ? `Boka för ${kr(pris)}` : 'Boka plats'}</Knapp>
        </>
      )}
    </>
  )
}
