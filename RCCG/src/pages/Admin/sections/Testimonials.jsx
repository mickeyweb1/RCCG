import { MessageCircle } from 'lucide-react'

export default function Testimonials() {
  return (
    <div className="admin-panel admin-section-preview">
      <div className="empty-icon"><MessageCircle size={27} /></div>
      <h3>Private testimony submissions</h3>
      <p>
        This section is intended for private testimony submissions. No real
        submissions are available in this frontend preview. Submissions do not
        automatically become publicly visible.
      </p>
    </div>
  )
}
