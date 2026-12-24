import { Link } from 'react-router-dom'
import Bild from './Bild'

export default function TranarKort({ t }) {
  return (
    <Link to={`/tranare?boka=${t.id}`} className="kort tranarkort neon">
      <Bild namn={t.bild} motiv={t.motiv} alt={t.namn} fokus={t.fokus} />
      <div className="kort-text">
        <h3>{t.namn}</h3>
        <p>{t.roll}</p>
        <blockquote>”{t.citat}”</blockquote>
        <span className="kort-lank">Boka {t.namn.split(' ')[0]}</span>
      </div>
    </Link>
  )
}
