import Eyebrow from './Eyebrow.jsx'

export default function SectionTitle({ eyebrow, title, text, centered = false }) {
  return (
    <div className={`section-title ${centered ? 'text-center' : ''}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  )
}
