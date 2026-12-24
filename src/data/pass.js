import { franNyckel, harPasserat, hash, kommandeDagar } from '../lib/datum'

export const PASSTYPER = [
  { id: 'spinning', namn: 'Spinning', min: 45, sal: 'Spinningsalen', platser: 18, niva: 'Alla nivåer', motiv: 'spinning', bild: 'pass-spinning', om: 'Intervaller och backar till hög musik. Du styr motståndet själv, så det passar både första gången och hundrade.' },
  { id: '360', namn: '360', min: 50, sal: '360-zonen', platser: 14, niva: 'Medel', motiv: 'kettlebell', bild: 'pass-360', om: 'Hela kroppen på stationer: kettlebells, slam balls, rodd och kroppsvikt. Ni byter station tillsammans.' },
  { id: 'skivstang', namn: 'Skivstång', min: 55, sal: 'Stora salen', platser: 16, niva: 'Alla nivåer', motiv: 'hantel', bild: 'pass-skivstang', om: 'Styrka i grupp med lätta till medeltunga vikter och många repetitioner.' },
  { id: 'hiit', namn: 'HIIT 30', min: 30, sal: '360-zonen', platser: 14, niva: 'Tufft', motiv: 'rep', bild: 'pass-hiit', om: 'Trettio minuter med korta, hårda intervaller. Klart innan lunchen är slut.' },
  { id: 'yoga', namn: 'Yoga', min: 60, sal: 'Stora salen', platser: 16, niva: 'Alla nivåer', motiv: 'matta', bild: 'pass-yoga', om: 'Lugnt flöde för rörlighet och balans. Mattor finns att låna.' },
  { id: 'core', namn: 'Core', min: 30, sal: 'Stora salen', platser: 16, niva: 'Medel', motiv: 'maskin', bild: 'pass-core', om: 'Mage, rygg och höfter. Kort pass som gör skillnad i allt annat du tränar.' },
]

export const hittaPass = (id) => PASSTYPER.find((p) => p.id === id)

// Veckoschema, 0 = söndag
const VECKA = {
  1: [['06:30', 'spinning', 'Nils'], ['12:00', 'hiit', 'Nils'], ['17:30', '360', 'Nils'], ['18:45', 'yoga', 'Andreas']],
  2: [['06:30', 'core', 'Saga'], ['16:45', 'skivstang', 'Saga'], ['18:00', 'spinning', 'Nils'], ['19:15', '360', 'Nils']],
  3: [['06:30', '360', 'Nils'], ['12:00', 'core', 'Andreas'], ['17:30', 'spinning', 'Nils'], ['18:45', 'skivstang', 'Saga']],
  4: [['06:30', 'spinning', 'Nils'], ['12:00', 'hiit', 'Saga'], ['17:30', '360', 'Nils'], ['19:00', 'yoga', 'Andreas']],
  5: [['06:30', 'hiit', 'Nils'], ['12:00', 'spinning', 'Nils'], ['16:30', 'skivstang', 'Saga']],
  6: [['09:00', '360', 'Nils'], ['10:15', 'spinning', 'Nils'], ['11:30', 'yoga', 'Andreas']],
  0: [['10:00', 'yoga', 'Andreas'], ['16:00', 'spinning', 'Nils'], ['17:15', 'core', 'Saga']],
}

export const PASS_PER_VECKA = Object.values(VECKA).flat().length

export const schemaFor = (datum) =>
  VECKA[franNyckel(datum).getDay()].map(([tid, passId, ledare]) => {
    const typ = hittaPass(passId)
    const id = `${datum}-${tid}-${passId}`
    return {
      id, datum, tid, ledare, passId, typ,
      bokade: Math.min(typ.platser, Math.floor(typ.platser * 0.35) + (hash(id) % typ.platser)),
      passerat: harPasserat(datum, tid),
    }
  })

export const nastaPass = (antal) =>
  kommandeDagar(7).flatMap(schemaFor).filter((p) => !p.passerat).slice(0, antal)
