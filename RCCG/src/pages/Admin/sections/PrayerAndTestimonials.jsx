
import { useState } from 'react'
import { HandHeart, MessageCircle } from 'lucide-react'
import PrayerRequests from './PrayerRequests.jsx'
import Testimonials from './Testimonials.jsx'

export default function PrayerAndTestimonials() {
  const [activeTab, setActiveTab] = useState('prayer')

  return (
    <section className="admin-submission-page">
      <div
        className="admin-submission-tabs"
        role="group"
        aria-label="Choose submission section"
      >
        <button
          type="button"
          className={`admin-submission-tab ${
            activeTab === 'prayer' ? 'active' : ''
          }`}
          aria-pressed={activeTab === 'prayer'}
          onClick={() => setActiveTab('prayer')}
        >
          <HandHeart size={18} />
          Prayer requests
        </button>

        <button
          type="button"
          className={`admin-submission-tab ${
            activeTab === 'testimonials' ? 'active' : ''
          }`}
          aria-pressed={activeTab === 'testimonials'}
          onClick={() => setActiveTab('testimonials')}
        >
          <MessageCircle size={18} />
          Testimonials
        </button>
      </div>

      <div className="admin-submission-content" aria-live="polite">
        {activeTab === 'prayer'
          ? <PrayerRequests />
          : <Testimonials />}
      </div>
    </section>
  )
}
