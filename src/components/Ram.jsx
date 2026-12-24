import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useMedlem } from '../state/Medlem'
import { Knapp } from './Bas'
import Logga from './Logga'

const LANKAR = [['/gymmet', 'Gymmet'], ['/pass', 'Pass'], ['/tranare', 'Tränare'], ['/medlemskap', 'Medlemskap']]
const TITLAR = {
  '/': 'Ta i! Gym i Mjölby', '/gymmet': 'Gymmet', '/pass': 'Boka pass', '/tranare': 'Tränare och kost',
  '/medlemskap': 'Medlemskap', '/bli-medlem': 'Bli medlem', '/logga-in': 'Logga in', '/provtraning': 'Provträna gratis', '/mina-sidor': 'Mina sidor',
}

function Header() {
  const { medlem } = useMedlem()
  const [oppen, setOppen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOppen(false), [pathname])
  return (
    <header className={`header ${oppen ? 'oppen' : ''}`}>
      <div className="mitt header-rad">
        <Link to="/" className="header-logga" aria-label="Ta i! Startsidan"><Logga /></Link>
        <nav id="meny" className="nav" aria-label="Huvudmeny">
          {LANKAR.map(([to, namn]) => <NavLink key={to} to={to}>{namn}</NavLink>)}
          {!medlem && <NavLink to="/logga-in" className="nav-mobil">Logga in</NavLink>}
        </nav>
        <div className="header-hoger">
          {medlem ? (
            <Link to="/mina-sidor" className="profil">
              <b aria-hidden="true">{medlem.namn[0]}</b><span>Mina sidor</span>
            </Link>
          ) : (
            <>
              <Link to="/logga-in" className="logga-in">Logga in</Link>
              <Knapp to="/bli-medlem">Bli medlem</Knapp>
            </>
          )}
          <button type="button" className="hamburgare" aria-expanded={oppen} aria-controls="meny" aria-label={oppen ? 'Stäng menyn' : 'Öppna menyn'} onClick={() => setOppen(!oppen)}><i /><i /></button>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  const { medlem } = useMedlem()
  return (
    <footer className="footer">
      <div className="mitt footer-galler">
        <nav className="footer-nav" aria-label="Sidfot">
          <Link to="/">Hem</Link>
          {LANKAR.map(([to, namn]) => <Link key={to} to={to}>{namn}</Link>)}
        </nav>
        <div className="footer-info">
          <Logga />
          <dl>
            <div><dt>Adress</dt><dd>Kungsvägen 5, Mjölby</dd></div>
            <div><dt>Öppet</dt><dd>Dygnet runt, alla dagar</dd></div>
            <div><dt>Telefon</dt><dd>0142-555 01 23</dd></div>
            <div><dt>Mejl</dt><dd>hej@tai.example</dd></div>
          </dl>
          <Knapp variant="linje" to={medlem ? '/mina-sidor' : '/bli-medlem'}>{medlem ? 'Mina sidor' : 'Bli medlem'}</Knapp>
        </div>
      </div>
      <div className="mitt footer-fin">
        <p>Ta i! är ett fiktivt gym. Personer, priser och pass är exempel.</p>
        <p>Kod och design: <a href="https://kodochdesign.se" target="_blank" rel="noopener">Josefine Eriksson</a></p>
      </div>
    </footer>
  )
}

export default function Ram() {
  const { pathname, hash, search } = useLocation()
  const { notis } = useMedlem()

  useEffect(() => {
    // Sidor med #lokal eller ?boka= scrollar själva till rätt ställe
    if (!hash && !search.includes('boka=')) window.scrollTo({ top: 0, behavior: 'instant' })
    document.title = pathname === '/' ? TITLAR['/'] : `${TITLAR[pathname] ?? 'Sidan finns inte'} | Ta i!`
  }, [pathname])

  // Neonkanten på korten följer muspekaren
  useEffect(() => {
    const folj = (e) => {
      const kort = e.target.closest?.('.neon')
      if (!kort) return
      const r = kort.getBoundingClientRect()
      kort.style.setProperty('--mx', `${e.clientX - r.left}px`)
      kort.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', folj, { passive: true })
    return () => window.removeEventListener('pointermove', folj)
  }, [])

  return (
    <>
      <a className="hoppa" href="#innehall">Hoppa till innehållet</a>
      <Header />
      <main id="innehall"><Outlet /></main>
      <Footer />
      <div className="notis" role="status">{notis && <p>{notis}</p>}</div>
    </>
  )
}
