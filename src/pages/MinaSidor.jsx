import { Link, Navigate } from 'react-router-dom'
import { Glod, Knapp } from '../components/Bas'
import LasUpp from '../components/LasUpp'
import { BELAGGNING, folkNiva } from '../data/lokaler'
import { datumLang, dagSiffra, harPasserat, kommandeDagar, kr, manadsnamn, veckodagKort } from '../lib/datum'
import { useMedlem } from '../state/Medlem'

export default function MinaSidor() {
  const { medlem, plan, bokningar, kvar, avboka, loggaUt } = useMedlem()
  if (!medlem) return <Navigate to="/logga-in" replace />

  const [idag] = kommandeDagar(1)
  const timme = new Date().getHours()
  const kommande = bokningar.filter((b) => !harPasserat(b.datum, b.tid)).sort((a, b) => (a.datum + a.tid).localeCompare(b.datum + b.tid))
  const manad = manadsnamn(idag)
  const passKvar = kvar('pass', idag)
  const ptKvar = kvar('pt', idag)

  return (
    <section className="minasidor">
      <Glod />
      <div className="mitt">
        <div className="ms-topp">
          <h1>Hej {medlem.namn.split(' ')[0]}, <em>dags att ta i?</em></h1>
          <button type="button" className="textknapp" onClick={loggaUt}>Logga ut</button>
        </div>
        <div className="ms-galler">
          <div className="panel ms-las neon"><LasUpp /></div>

          <div className="panel ms-bokningar">
            <h2>Dina bokningar</h2>
            {kommande.length ? (
              <ul>{kommande.map((b) => (
                <li key={b.id}>
                  <span className="ms-datum"><span>{veckodagKort(b.datum)}</span><b>{dagSiffra(b.datum)}</b></span>
                  <span><b>{b.titel}</b><span>{datumLang(b.datum)} kl. {b.tid}, {b.min} min</span><span>Med {b.med}, {b.plats}{b.kostnad ? `, ${kr(b.kostnad)}` : ''}</span></span>
                  <button type="button" className="textknapp" onClick={() => avboka(b.id)} aria-label={`Avboka ${b.titel} ${datumLang(b.datum)}`}>Avboka</button>
                </li>
              ))}</ul>
            ) : <p className="tomt">Inget inbokat än. Hitta ett pass som lockar.</p>}
            <div className="knappar"><Knapp to="/pass">Boka pass</Knapp><Knapp to="/tranare?boka=saga" variant="linje">Boka tränare</Knapp></div>
          </div>

          <div className="panel ms-plan">
            <h2>{plan.namn}</h2><p>{plan.kort}</p>
            <dl>
              <div><dt>Gruppass kvar i {manad}</dt><dd>{plan.passPerManad === Infinity ? 'Fritt' : plan.passPerManad ? `${passKvar} av ${plan.passPerManad}` : 'Ingår inte'}</dd></div>
              <div><dt>Tränartid kvar i {manad}</dt><dd>{plan.ptPerManad ? `${ptKvar} av ${plan.ptPerManad}` : 'Ingår inte'}</dd></div>
            </dl>
            <Link to="/medlemskap">Byt medlemskap</Link>
          </div>

          <div className="panel ms-folk">
            <h2>{folkNiva(BELAGGNING[timme])}</h2><p>Så brukar det se ut under dygnet. Timmen nu är markerad.</p>
            <div className="staplar" role="img" aria-label={`Beläggning per timme. Just nu cirka ${BELAGGNING[timme]} procent. Mest folk är det mellan 17 och 19.`}>
              {BELAGGNING.map((n, t) => <i key={t} className={t === timme ? 'nu' : ''} style={{ height: `${n}%` }} title={`Kl. ${t}: ${n} %`} />)}
            </div>
            <div className="staplar-tid" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
