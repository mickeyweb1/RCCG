import { Clock3, MapPin, User, Globe, Megaphone, Download, ArrowUpRight, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { church } from '../../data/church.js'
import { getProgrammeStatus } from '../../utils/dateHelpers.js'

export default function ProgrammeCard({ programme, now }) {
  const status = getProgrammeStatus(programme, now)
  const chips = [
    programme.time && [Clock3, programme.time],
    programme.venue && [MapPin, programme.venue],
    programme.minister && [User, programme.minister],
    programme.audience && [Globe, programme.audience],
    programme.focus && [Megaphone, programme.focus],
  ].filter(Boolean)
  const sourceUrl = programme.sourceUrl || null

  return (
    <article className="pg-card">
      <div className="programme-flyer-column">
        {programme.flyerUrl ? (
          <div className="pg-flyer"><img src={programme.flyerUrl} alt={`${programme.title} flyer`} loading="lazy" /></div>
        ) : (
          <div className="programme-flyer-placeholder">
            <span className="flyer-brand">THE REDEEMED CHRISTIAN CHURCH OF GOD</span>
            <div className="flyer-decoration"><span>2026</span><h3>{programme.theme || programme.title}</h3><div className="flyer-gold-line" /><p>{programme.category || 'CHURCH PROGRAMME'}</p></div>
            <div className="flyer-date"><strong>{programme.startDate ? new Date(`${programme.startDate}T00:00:00`).getDate() : ''}</strong><span>{programme.date || programme.dateLabel || 'DATE TO BE ANNOUNCED'}</span></div>
            <span className="flyer-footer">{programme.venue || church.shortName}</span>
          </div>
        )}
        {sourceUrl && <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="programme-download"><Download size={17} />View official programme<ArrowUpRight size={15} /></a>}
      </div>
      <div className="pg-body">
        {status.label && <span className={`pg-badge ${status.key === 'live' ? 'pg-badge-live' : ''}`}>{status.label}</span>}
        <span className="pg-date">{programme.date || programme.dateLabel || 'Date to be announced'}</span>
        <h3 className="pg-title">{programme.title}</h3>
        {programme.theme && <p className="pg-theme">Theme: <strong>{programme.theme}</strong></p>}
        {programme.themeVerse && <p className="pg-description">Scripture: {programme.themeVerse}</p>}
        {programme.description && <p className="pg-description">{programme.description}</p>}
        {chips.length > 0 && <div className="pg-chips">{chips.map(([Icon, value], index) => <div className="pg-chip" key={index}><Icon size={17} /><span>{value}</span></div>)}</div>}
        <div className="pg-actions"><Link to={`/events/${programme.id}`} className="pg-learn">View event details<ArrowRight size={16} /></Link></div>
      </div>
    </article>
  )
}
