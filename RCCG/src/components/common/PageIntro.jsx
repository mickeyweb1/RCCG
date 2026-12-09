import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import Eyebrow from './Eyebrow.jsx'

export default function PageIntro({ eyebrow, title, text }) {
  return (
    <section className="page-intro">
      <div className="container">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{text}</p>
        <div className="breadcrumbs"><Link to="/">Home</Link><ChevronRight size={14} />{title}</div>
      </div>
    </section>
  )
}
