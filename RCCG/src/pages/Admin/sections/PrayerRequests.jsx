import { HandHeart } from 'lucide-react'

export default function PrayerRequests() {
  return (
    <div className="admin-panel admin-section-preview">
      <div className="empty-icon"><HandHeart size={27} /></div>
      <h3>Private prayer requests</h3>
      <p>
        This section is intended for private prayer submissions. No real
        submissions are available in this frontend preview. In a future secure
        backend, requests must only be accessible to authorised church
        administrators.
      </p>
    </div>
  )
}
