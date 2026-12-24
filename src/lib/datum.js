// Alla datum hanteras som lokala nycklar: "2026-01-31"
export const nyckel = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export const franNyckel = (k) => {
  const [y, m, d] = k.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const kommandeDagar = (antal) => {
  const nu = new Date()
  return Array.from({ length: antal }, (_, i) =>
    nyckel(new Date(nu.getFullYear(), nu.getMonth(), nu.getDate() + i)),
  )
}

const format = (k, val) => new Intl.DateTimeFormat('sv-SE', val).format(franNyckel(k))
const stor = (s) => s[0].toUpperCase() + s.slice(1)

export const veckodagKort = (k) => stor(format(k, { weekday: 'short' }).replace('.', ''))
export const dagSiffra = (k) => franNyckel(k).getDate()
export const manadsnamn = (k) => format(k, { month: 'long' })
export const datumLang = (k) => {
  const [idag, imorgon] = kommandeDagar(2)
  if (k === idag) return 'I dag'
  if (k === imorgon) return 'I morgon'
  return stor(format(k, { weekday: 'long', day: 'numeric', month: 'long' }))
}

export const harPasserat = (k, tid) => {
  const [h, m] = tid.split(':').map(Number)
  const d = franNyckel(k)
  d.setHours(h, m)
  return d < new Date()
}

// Stabilt "slumptal" så att mockdatan ser likadan ut vid varje laddning
export const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)

export const kr = (n) => `${n.toLocaleString('sv-SE')} kr`
