<<<<<<< HEAD
import { MessageCircle } from 'lucide-react'
=======

import { MessageCircle, ShieldCheck } from 'lucide-react'
>>>>>>> 02d4c1fbfee3e35afcb1da541b682fd3b2a8649b

export default function Testimonials() {
  return (
    <div className="admin-panel admin-section-preview">
<<<<<<< HEAD
      <div className="empty-icon"><MessageCircle size={27} /></div>
      <h3>Private testimony submissions</h3>
      <p>
        This section is intended for private testimony submissions. No real
        submissions are available in this frontend preview. Submissions do not
        automatically become publicly visible.
      </p>
=======
      <div className="empty-icon">
        <MessageCircle size={27} />
      </div>

      <h3>Private testimony submissions</h3>

      <p>
        This is where authorised church staff will review
        testimonies submitted through the website.
      </p>

      <div className="privacy-note">
        <ShieldCheck size={18} />
        <span>
          Testimonies remain private and are not automatically
          published. No real submissions are connected in this preview.
        </span>
      </div>
>>>>>>> 02d4c1fbfee3e35afcb1da541b682fd3b2a8649b
    </div>
  )
}
