export default function EmptyContent({ icon, title, text }) {
  return (
    <div className="empty-content">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}
