import { HandHeart, ShieldCheck } from 'lucide-react'

export default function PrayerRequests() {
  return (
    <div className="admin-panel admin-section-preview">
      <div className="empty-icon">
        <HandHeart size={27} />
      </div>

      <h3>Private prayer requests</h3>
      <p>
        This section is intended for private prayer submissions. No real
        submissions are available in this frontend preview.
      </p>

      <div className="privacy-note">
        <ShieldCheck size={18} />
        <span>
          If a secure backend is implemented in the future, requests must only
          be accessible to authorised church administrators.
        </span>
      </div>
    </div>
  )
}
