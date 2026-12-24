import { dagSiffra, datumLang, veckodagKort } from '../lib/datum'

export default function Dagar({ dagar, vald, valj }) {
  return (
    <div className="dagar" role="group" aria-label="Välj dag">
      {dagar.map((d, i) => (
        <button key={d} type="button" aria-pressed={d === vald} aria-label={datumLang(d)} onClick={() => valj(d)}>
          <span>{i === 0 ? 'I dag' : veckodagKort(d)}</span><b>{dagSiffra(d)}</b>
        </button>
      ))}
    </div>
  )
}
