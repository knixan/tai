// Lägg en bild i src/bilder med rätt namn så används den automatiskt.
// Exempel: src/bilder/hero.jpg  ->  <Bild namn="hero" />
const filer = import.meta.glob([
  '../bilder/*.{png,jpg,jpeg,webp,avif,svg}',
  '../bilder/webb/*.webp',
  '!../bilder/{andreas,jenny,nils,saga}.jpg', // stora original, lätta versioner ligger i webb/
], {
  eager: true,
  query: '?url',
  import: 'default',
})

const BILDER = Object.fromEntries(
  Object.entries(filer).map(([sokvag, url]) => [sokvag.split('/').pop().replace(/\.\w+$/, ''), url]),
)

export const bildUrl = (namn) => BILDER[namn]
