
import { MessageCircle, ShieldCheck } from 'lucide-react'

export default function Testimonials() {
  return (
    <div className="admin-panel admin-section-preview">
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
    </div>
  )
}
