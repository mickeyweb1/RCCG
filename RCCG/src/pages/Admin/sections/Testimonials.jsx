import { MessageCircle, ShieldCheck } from 'lucide-react'

export default function Testimonials() {
  return (
    <div className="admin-panel admin-section-preview">
      <div className="empty-icon">
        <MessageCircle size={27} />
      </div>

      <h3>Private testimony submissions</h3>
      <p>
        This section is intended for private testimony submissions. No real
        submissions are available in this frontend preview.
      </p>

      <div className="privacy-note">
        <ShieldCheck size={18} />
        <span>
          Submissions do not automatically become publicly visible.
        </span>
      </div>
    </div>
  )
}
