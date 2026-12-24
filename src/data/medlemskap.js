export const DROPIN_PASS = 129
export const DROPIN_PT = 595
export const PRIS_KOST = 495 // kostrådgivning ingår inte i något medlemskap

// passPerManad / ptPerManad styr vad som ingår när man bokar
export const MEDLEMSKAP = [
  {
    id: 'basic',
    namn: 'Basic',
    pris: 299,
    kort: 'Bara gymmet',
    passar: 'För dig som tränar på egen hand och vill komma in när du vill.',
    passPerManad: 0,
    ptPerManad: 0,
    ingar: ['Gymmet dygnet runt', 'Maskiner och fria vikter', 'Lås upp dörren med mobilen'],
  },
  {
    id: 'premium',
    namn: 'Premium',
    pris: 399,
    kort: 'Gym och 1 gruppass i månaden',
    passar: 'För dig som mest kör själv men vill ha ett pass att se fram emot.',
    passPerManad: 1,
    ptPerManad: 0,
    ingar: ['Allt i Basic', '1 gruppass varje månad', 'Välj fritt mellan alla pass'],
  },
  {
    id: 'exklusiv',
    namn: 'Exklusiv',
    pris: 999,
    kort: 'Gym, alla pass och tränare',
    passar: 'För dig som vill ha en plan, en tränare och fri tillgång till alla pass.',
    passPerManad: Infinity,
    ptPerManad: 2,
    ingar: ['Allt i Basic', 'Hur många gruppass du vill', 'Personlig tränare 2 gånger i månaden'],
    varde: `Bara tränartimmarna är värda ${(2 * DROPIN_PT).toLocaleString('sv-SE')} kr i månaden.`,
  },
]

export const hittaPlan = (id) => MEDLEMSKAP.find((p) => p.id === id)
