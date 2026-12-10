
import { HandHeart, ShieldCheck } from 'lucide-react'

export default function PrayerRequests() {
  return (
    <div className="admin-panel admin-section-preview">
      <div className="empty-icon">
        <HandHeart size={27} />
      </div>

      <h3>Private prayer requests</h3>

      <p>
        Prayer requests submitted through the website are intended
        only for authorised church administrators.
      </p>

      <div className="privacy-note">
        <ShieldCheck size={18} />
        <span>
          No real submissions are available in this frontend preview.
          A secure submission system and restricted access will be
          required before this section can receive requests.
        </span>
      </div>
    </div>
  )
}
