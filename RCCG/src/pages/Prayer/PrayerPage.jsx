import { useState } from 'react'
import { HandHeart, MessageCircle, Send, ShieldCheck } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import './PrayerPage.css'

export default function PrayerPage() {
  const [activeTab, setActiveTab] = useState('prayer')
  const [submitted, setSubmitted] = useState(false)

  const isPrayer = activeTab === 'prayer'

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <Layout>
      <PageIntro
        eyebrow="PRAYER & TESTIMONY"
        title="Prayer Request & Testimony"
        text="Share your prayer needs or tell us what God has done in your life."
      />

      <section className="section">
        <div className="container form-layout prayer-page-layout">

          <div className="form-side">
            <div className="form-side-icon">
              <HandHeart size={30} />
            </div>

            <Eyebrow>WE ARE HERE FOR YOU</Eyebrow>

            <h2>
              {isPrayer
                ? 'You do not have to pray alone.'
                : 'Your testimony can encourage someone.'}
            </h2>

            <p>
              {isPrayer
                ? 'Whatever you are going through, you can share your prayer request with us. Our prayer team would be glad to stand with you in prayer.'
                : 'Has God done something wonderful in your life? Share your testimony and encourage others through your story.'}
            </p>

            <div className="privacy-note">
              <ShieldCheck />
              <span>
                Your submission should be handled respectfully and
                confidentially by authorised church staff.
              </span>
            </div>
          </div>

          <div className="prayer-form-wrapper">

            <div className="prayer-tabs" role="tablist" aria-label="Choose submission type">
              <button
                type="button"
                role="tab"
                aria-selected={isPrayer}
                className={`prayer-tab ${isPrayer ? 'active' : ''}`}
                onClick={() => handleTabChange('prayer')}
              >
                <HandHeart size={18} />
                Prayer Request
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={!isPrayer}
                className={`prayer-tab ${!isPrayer ? 'active' : ''}`}
                onClick={() => handleTabChange('testimony')}
              >
                <MessageCircle size={18} />
                Testimony
              </button>
            </div>

            <div className="notice-box" role="note">
              <ShieldCheck />
              <div>
                <b>Frontend preview only</b>
                <p>
                  Submissions are private and are not sent or stored by this
                  website.
                </p>
              </div>
            </div>

            <form className="site-form prayer-form" onSubmit={handleSubmit}>
              <span className="demo-label">
                {isPrayer ? 'PRAYER REQUEST FORM' : 'TESTIMONY FORM'}
              </span>

              <div className="prayer-form-heading">
                <h3>
                  {isPrayer ? 'Share your prayer request' : 'Share your testimony'}
                </h3>
                <p>
                  Please fill in your details below.
                </p>
              </div>

              <div className="prayer-name-fields">
                <label>
                  First Name
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Enter your first name"
                    autoComplete="given-name"
                    required
                  />
                </label>

                <label>
                  Last Name
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Enter your last name"
                    autoComplete="family-name"
                    required
                  />
                </label>
              </div>

              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                />
              </label>

              <label>
                {isPrayer ? 'Your Prayer Request' : 'Your Testimony'}

                <textarea
                  key={activeTab}
                  name={isPrayer ? 'prayerRequest' : 'testimony'}
                  rows="6"
                  placeholder={
                    isPrayer
                      ? 'Write your prayer request here...'
                      : 'Share what God has done in your life...'
                  }
                  required
                />
              </label>

              <button className="btn btn-primary" type="submit">
                {isPrayer ? 'Submit Prayer Request' : 'Submit Testimony'}
                <Send size={16} />
              </button>

              {submitted && (
                <p className="form-feedback" role="status">
                  This is a website preview. Your submission has not been
                  sent or stored. The church will need to connect a
                  submission system before this form can receive entries.
                </p>
              )}
            </form>
          </div>

        </div>
      </section>
    </Layout>
  )
}
