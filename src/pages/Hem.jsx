import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Glod, Knapp, Rubrik, Slutband } from '../components/Bas'
import Bild from '../components/Bild'
import PassDialog from '../components/PassDialog'
import PassRad from '../components/PassRad'
import PlanValjare from '../components/PlanValjare'
import Snabbrad from '../components/Snabbrad'
import Skiva from '../components/Skiva'
import Telefon from '../components/Telefon'
import TranarKort from '../components/TranarKort'
import { bildUrl } from '../data/bilder'
import { LOKALER } from '../data/lokaler'
import { nastaPass, PASS_PER_VECKA } from '../data/pass'
import { TRANARE } from '../data/tranare'
import { datumLang } from '../lib/datum'
import { useMedlem } from '../state/Medlem'

export default function Hem() {
  const { medlem } = useMedlem()
  const [pass, setPass] = useState(null)
  const [plan, setPlan] = useState('premium')
  const hero = bildUrl('hero')
  const kommande = nastaPass(4)

  return (
    <>
      <section className={`hero ${hero ? 'hero-foto' : ''}`}>
        <Glod />
        {hero
          ? <img className="hero-bild" src={hero} alt="" />
          : <div className="hero-skivor"><Skiva farg="gron" vikt="10" /><Skiva vikt="25" /></div>}
        <div className="hero-galler" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="mitt hero-text">
          <p className="oppet"><i />Öppet nu och hela natten</p>
          <h1><span>Ta i</span> <em>dygnet runt</em></h1>
          <p className="hero-ingress">Maskiner, fria vikter, spinning och 360-pass på Kungsvägen 5 i Mjölby. Du låser upp dörren med mobilen.</p>
          <div className="knappar">
            <Knapp to={medlem ? '/mina-sidor' : '/bli-medlem'}>{medlem ? 'Lås upp dörren' : 'Bli medlem'}</Knapp>
            <Knapp to="/pass" variant="linje">Boka pass</Knapp>
          </div>
        </div>
      </section>
      <Snabbrad />

      <section className="mitt sektion trappa">
        <div className="ruta neon t1"><span>Öppet varje dygn</span><b>24/7</b></div>
        <div className="t-text">
          <Rubrik rad1="Ditt gym," rad2="mitt i Mjölby">Kör själv mitt i natten, tillsammans på ett pass eller med en tränare som håller koll på tekniken. Alla är välkomna, oavsett om det är ditt första lyft eller ditt tusende.</Rubrik>
        </div>
        <div className="ruta neon ruta-cerise t2"><span>Pass varje vecka</span><b>{PASS_PER_VECKA}</b></div>
        <div className="ruta neon t3"><span>Personliga tränare</span><b>3</b></div>
        <div className="ruta neon t4"><span>Medlemskap från</span><b>299<small> kr/mån</small></b></div>
        <div className="t-lank"><p>Kom och känn på det innan du bestämmer dig.</p><div className="knappar"><Knapp to="/provtraning">Boka provträning</Knapp><Knapp to="/gymmet" variant="linje">Se lokalerna</Knapp></div></div>
      </section>

      <section className="mitt sektion">
        <Rubrik rad1="Välj hur du" rad2="vill ta i" />
        <div className="kortrad kortrad-4">
          {LOKALER.map((l) => (
            <Link key={l.id} to={`/gymmet#${l.id}`} className="kort neon">
              <Bild namn={l.bild} motiv={l.motiv} alt={l.namn} />
              <div className="kort-text"><h3>{l.namn}</h3><p>{l.punkter[0]}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="sektion band-gron">
        <div className="mitt delad">
          <div>
            <Rubrik rad1="Nästa pass" rad2="på schemat">Boka plats direkt. Med Premium ingår ett pass i månaden, med Exklusiv så många du vill.</Rubrik>
            <Knapp to="/pass" variant="linje">Hela schemat</Knapp>
          </div>
          <div className="passlista">
            {kommande.map((p, i) => (
              <div key={p.id}>
                {p.datum !== kommande[i - 1]?.datum && <h3 className="passdag">{datumLang(p.datum)}</h3>}
                <PassRad pass={p} valj={setPass} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sektion app-sektion">
        <Glod />
        <div className="mitt delad">
          <div>
            <Rubrik rad1="Mobilen är" rad2="din nyckel">Ingen tagg att glömma hemma. Öppna appen vid dörren, håll in skivan och kliv in. Prova här!</Rubrik>
            <ul className="app-lista">
              <li><b>Lås upp</b> dörren när som helst på dygnet</li>
              <li><b>Boka och avboka</b> pass på några sekunder</li>
              <li><b>Se hur mycket folk</b> det är innan du åker</li>
            </ul>
          </div>
          <Telefon />
        </div>
      </section>

      <section className="mitt sektion">
        <Rubrik rad1="Teamet som" rad2="tar i med dig" />
        <div className="kortrad kortrad-4 team">{TRANARE.map((t) => <TranarKort key={t.id} t={t} />)}</div>
      </section>

      <section className="mitt sektion">
        <Rubrik rad1="Hitta ditt" rad2="medlemskap" />
        <PlanValjare vald={plan} valj={setPlan}>
          <Knapp to={medlem ? '/medlemskap' : `/bli-medlem?plan=${plan}`}>{medlem ? 'Se ditt medlemskap' : 'Välj medlemskapet'}</Knapp>
        </PlanValjare>
      </section>

      <Slutband>Dörren är öppen. Ta i!</Slutband>
      <PassDialog pass={pass} stang={() => setPass(null)} />
    </>
  )
}
