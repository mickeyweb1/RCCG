import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function FeatureCard({ icon, title, text, to, link }) {
  return (
    <article className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
      <Link to={to} className="text-link">{link} <ArrowUpRight size={16} /></Link>
    </article>
  )
}
