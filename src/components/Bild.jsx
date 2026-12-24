import { bildUrl } from '../data/bilder'
import Motiv from './Motiv'

export default function Bild({ namn, alt = '', motiv = 'lokal', className = '', fokus }) {
  const url = bildUrl(namn)
  return (
    <div className={`bild ${className}`}>
      {url ? <img src={url} alt={alt} loading="lazy" style={{ objectPosition: fokus }} /> : (
        <div className="bild-tom">
          <Motiv namn={motiv} />
          <span className="bild-namn">{namn}.jpg</span>
        </div>
      )}
    </div>
  )
}
