import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { DROPIN_PASS, DROPIN_PT, PRIS_KOST, hittaPlan } from '../data/medlemskap'
import { schemaFor } from '../data/pass'
import { ptTider } from '../data/tranare'
import { kommandeDagar } from '../lib/datum'

// All "backend" i prototypen: en inloggad medlem och bokningar i localStorage.
const LAGRING = 'tai-demo'
const Ctx = createContext(null)
export const useMedlem = () => useContext(Ctx)

const las = () => {
  try {
    const sparat = JSON.parse(localStorage.getItem(LAGRING))
    return sparat && hittaPlan(sparat.medlem?.planId) ? sparat : null
  } catch {
    return null
  }
}

const PRIS = { pass: DROPIN_PASS, pt: DROPIN_PT, kost: PRIS_KOST }
const TOMT = { medlem: null, bokningar: [] }

export const passTillBokning = (p) => ({
  id: p.id, typ: 'pass', titel: p.typ.namn, datum: p.datum, tid: p.tid, min: p.typ.min, plats: p.typ.sal, med: p.ledare,
})

// Demokontot med Exklusiv har redan något inbokat, så att Mina sidor inte är tom
const startbokningar = (planId) => {
  if (planId !== 'exklusiv') return []
  const dagar = kommandeDagar(8).slice(1)
  const spinning = dagar.flatMap(schemaFor).find((p) => p.passId === 'spinning')
  const ptDag = dagar[3]
  const ptTid = ptTider('saga', ptDag).find((t) => t.ledig && t.tid !== spinning.tid)
  const bokningar = [{ ...passTillBokning(spinning), kostnad: 0 }]
  if (ptTid)
    bokningar.push({ id: `pt-saga-${ptDag}-${ptTid.tid}`, typ: 'pt', titel: 'Personlig träning', datum: ptDag, tid: ptTid.tid, min: 60, plats: 'Fria vikter', med: 'Saga Ekdahl', kostnad: 0 })
  return bokningar
}

export function MedlemProvider({ children }) {
  const [{ medlem, bokningar }, setData] = useState(() => las() ?? TOMT)
  const [notis, setNotis] = useState(null)
  const timer = useRef()

  useEffect(() => {
    try {
      localStorage.setItem(LAGRING, JSON.stringify({ medlem, bokningar }))
    } catch { /* privat läge: prototypen fungerar ändå tills sidan laddas om */ }
  }, [medlem, bokningar])

  const visaNotis = useCallback((text) => {
    clearTimeout(timer.current)
    setNotis(text)
    timer.current = setTimeout(() => setNotis(null), 4000)
  }, [])

  const varde = useMemo(() => {
    const plan = medlem && hittaPlan(medlem.planId)

    // Hur många som är kvar i medlemskapet för månaden som datumet ligger i
    const kvar = (typ, datum) => {
      if (!plan) return 0
      const tak = { pass: plan.passPerManad, pt: plan.ptPerManad }[typ] ?? 0
      const anvanda = bokningar.filter(
        (b) => b.typ === typ && b.kostnad === 0 && b.datum.slice(0, 7) === datum.slice(0, 7),
      ).length
      return Math.max(0, tak - anvanda)
    }
    const kostnad = (typ, datum) => (kvar(typ, datum) > 0 ? 0 : PRIS[typ])

    return {
      medlem, plan, bokningar, kvar, kostnad, notis, visaNotis,
      arBokad: (id) => bokningar.some((b) => b.id === id),
      krock: (datum, tid) => bokningar.find((b) => b.datum === datum && b.tid === tid),
      loggaIn: (planId, namn = 'Elin Berg') =>
        setData({ medlem: { namn, planId }, bokningar: startbokningar(planId) }),
      bliMedlem: (planId, namn) => setData({ medlem: { namn, planId }, bokningar: [] }),
      loggaUt: () => setData(TOMT),
      bytPlan: (planId) => {
        setData((d) => ({ ...d, medlem: { ...d.medlem, planId } }))
        visaNotis(`Du har nu ${hittaPlan(planId).namn}.`)
      },
      boka: (b) => {
        setData((d) => ({ ...d, bokningar: [...d.bokningar, { ...b, kostnad: kostnad(b.typ, b.datum) }] }))
        visaNotis(`${b.titel} är bokat.`)
      },
      avboka: (id) => {
        setData((d) => ({ ...d, bokningar: d.bokningar.filter((b) => b.id !== id) }))
        visaNotis('Bokningen är avbokad.')
      },
    }
  }, [medlem, bokningar, notis, visaNotis])

  return <Ctx.Provider value={varde}>{children}</Ctx.Provider>
}
