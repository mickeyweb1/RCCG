
import { AudioLines, ShieldCheck } from 'lucide-react'

export default function Sermons() {
  return (
    <div className="admin-panel admin-section-preview">
      <div className="empty-icon">
        <AudioLines size={27} />
      </div>

      <h3>Sermon library</h3>

      <p>
        Approved audio and video recordings will appear here
        when the church media team adds them.
      </p>

      <div className="privacy-note">
        <ShieldCheck size={18} />
        <span>
          No real sermon recordings are connected in this preview.
        </span>
      </div>
    </div>
  )
}
