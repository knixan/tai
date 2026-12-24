export const LOKALER = [
  { id: 'fria-vikter', namn: 'Fria vikter', bild: 'lokal-fria-vikter', motiv: 'hantel', text: 'Skivstänger, hantlar, bänkar och ställningar. Gott om golv och speglar där du behöver dem.', punkter: ['Hantlar 2–50 kg', '4 knäböjsställningar', '2 marklyftsplattformar'] },
  { id: 'maskiner', namn: 'Maskiner', bild: 'lokal-maskiner', motiv: 'maskin', text: 'Styrka för hela kroppen och kondition längs fönstren. Varje maskin har en kort instruktion i appen.', punkter: ['22 styrkemaskiner', '12 konditionsmaskiner', 'Dubbel kabelstation'] },
  { id: 'spinning', namn: 'Spinning', bild: 'lokal-spinning', motiv: 'spinning', text: 'Mörk sal, neonljus och bra ljud. Dörren stängs, musiken höjs och ni kör.', punkter: ['18 cyklar', 'Watt på varje cykel', 'Klickpedaler eller vanliga skor'] },
  { id: '360', namn: '360', bild: 'lokal-360', motiv: 'kettlebell', text: 'Öppen yta för funktionell träning. Här går 360-passen, och däremellan är zonen fri att använda.', punkter: ['Kettlebells 4–32 kg', 'Slam balls och battle ropes', 'Roddmaskiner'] },
]

// Beläggning per timme i procent, bara exempeldata
export const BELAGGNING = [4, 3, 2, 2, 5, 18, 46, 52, 38, 30, 28, 36, 44, 30, 26, 38, 66, 88, 82, 64, 42, 26, 14, 8]

export const folkNiva = (procent) => (procent < 30 ? 'Lugnt just nu' : procent < 65 ? 'Lagom mycket folk' : 'Mycket folk just nu')
