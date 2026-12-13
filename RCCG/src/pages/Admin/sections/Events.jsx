
import { CalendarDays, ShieldCheck } from 'lucide-react'

export default function Events() {
  return (
    <div className="admin-panel admin-section-preview">
      <div className="empty-icon">
        <CalendarDays size={27} />
      </div>

      <h3>Programme calendar</h3>

      <p>
        Confirmed parish programmes and events will appear here
        when the church adds their details.
      </p>

      <div className="privacy-note">
        <ShieldCheck size={18} />
        <span>
          No event records are connected in this preview.
          Dates and programme details should be verified by the church
          before publication.
        </span>
      </div>
    </div>
  )
}
