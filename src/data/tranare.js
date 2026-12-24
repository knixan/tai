import { hash, harPasserat } from '../lib/datum'

// Vad man bokar hos respektive person
export const TJANSTER = {
  pt: { titel: 'Personlig träning', min: 60, plats: 'Fria vikter', motes: 'Ni ses vid fria vikter.' },
  kost: { titel: 'Kostrådgivning', min: 45, plats: 'Samtalsrummet', motes: 'Ni ses i samtalsrummet.' },
}

export const TRANARE = [
  {
    id: 'andreas',
    typ: 'pt',
    namn: 'Andreas Lindgren',
    roll: 'Rörlighet och comeback',
    bild: 'andreas-gym',
    fokus: '50% 20%',
    motiv: 'person2',
    citat: 'Vi börjar där du är i dag.',
    om: 'Bygger upp dig i lugn takt efter ett uppehåll och får dig att röra dig friare.',
    passar: ['Tillbaka efter uppehåll', 'Rörlighet', 'Hållbar vardagsträning'],
  },
  {
    id: 'nils',
    typ: 'pt',
    namn: 'Nils Forsgren',
    roll: '360 och kondition',
    bild: 'nils-gym',
    fokus: '50% 5%',
    motiv: 'person2',
    citat: 'Du orkar en till. Jag räknar.',
    om: 'Lägger upp korta, hårda pass som går att få in mellan jobbet och hämtningen.',
    passar: ['Kondition', 'Funktionell styrka', 'Ont om tid'],
  },
  {
    id: 'saga',
    typ: 'pt',
    namn: 'Saga Ekdahl',
    roll: 'Styrka och teknik',
    bild: 'saga-gym',
    fokus: '50% 5%',
    motiv: 'person1',
    citat: 'Vi börjar med tekniken. Vikterna kommer sen.',
    om: 'Hjälper dig med knäböj, marklyft och bänkpress, från första lyftet till nytt personbästa.',
    passar: ['Nybörjare på fria vikter', 'Maxstyrka', 'Lyftteknik'],
  },
  {
    id: 'jenny',
    typ: 'kost',
    namn: 'Jenny Holm',
    roll: 'Kostspecialist',
    bild: 'jenny-gym',
    fokus: '50% 15%',
    motiv: 'person3',
    citat: 'Mat ska ge energi, inte dåligt samvete.',
    om: 'Hjälper dig att äta så att du orkar träna, återhämta dig och ha en vanlig vardag samtidigt.',
    passar: ['Mat före och efter träning', 'Enkla vanor som håller', 'Bygga muskler eller gå ner i vikt'],
  },
]

export const hittaTranare = (id) => TRANARE.find((t) => t.id === id)

const TIDER = ['07:00', '08:00', '10:00', '12:00', '14:00', '16:00', '17:00', '18:00', '19:00']

export const ptTider = (tranarId, datum) =>
  TIDER.map((tid) => ({
    tid,
    ledig: !harPasserat(datum, tid) && hash(tranarId + datum + tid) % 5 > 1,
  }))
