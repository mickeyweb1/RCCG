import { Church, Clock3 } from 'lucide-react'

export default function ServiceCard({ service, isNext = false }) {
  return (
    <article className={`service-card ${isNext ? 'is-next' : ''}`}>
      {isNext && <span className="next-badge">NEXT UP</span>}
      <div className="service-icon"><Church size={23} /></div>
      <span className="service-day">{service.day}</span>
      <h3>{service.title}</h3>
      <div className="service-time"><Clock3 size={16} />{service.time}</div>
      <p>{service.description}</p>
    </article>
  )
}
