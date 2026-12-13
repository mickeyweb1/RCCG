<<<<<<< HEAD
import { HandHeart } from 'lucide-react'
=======

import { HandHeart, ShieldCheck } from 'lucide-react'
>>>>>>> 02d4c1fbfee3e35afcb1da541b682fd3b2a8649b

export default function PrayerRequests() {
  return (
    <div className="admin-panel admin-section-preview">
<<<<<<< HEAD
      <div className="empty-icon"><HandHeart size={27} /></div>
      <h3>Private prayer requests</h3>
      <p>
        This section is intended for private prayer submissions. No real
        submissions are available in this frontend preview. In a future secure
        backend, requests must only be accessible to authorised church
        administrators.
      </p>
=======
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
>>>>>>> 02d4c1fbfee3e35afcb1da541b682fd3b2a8649b
    </div>
  )
}
