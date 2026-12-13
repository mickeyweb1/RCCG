
import { HandHeart, ShieldCheck } from 'lucide-react'

export default function PrayerRequests() {
  return (
    <div className="admin-panel admin-section-preview">
      <div className="empty-icon">
        <HandHeart size={27} />
      </div>

      <h3>Private prayer requests</h3>

      <p>
        This is where authorised church staff will review prayer
        requests submitted through the website.
      </p>

      <div className="privacy-note">
        <ShieldCheck size={18} />
        <span>
          Prayer requests must remain private and accessible only
          to authorised church personnel. No real submissions are
          connected in this preview.
        </span>
      </div>
    </div>
  )
}
