
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import EmptyContent from '../../components/common/EmptyContent.jsx'
import './TestimonialsPage.css'

export default function TestimonialsPage() {
  return (
    <Layout>
      <PageIntro
        eyebrow="SHARED WITH THE CHURCH"
        title="Testimonies"
        text="We welcome you to share what God has done in your life with the church."
      />

      <section className="section">
        <div className="container">
          <EmptyContent
            icon={<MessageCircle size={27} />}
            title="Testimonies are received privately"
            text="Every testimony submitted through our website is intended for the church team. Submissions are not displayed publicly."
          />

          <div className="testimony-cta">
            <div>
              <Eyebrow>SHARE YOUR STORY</Eyebrow>
              <h3>Has God done something wonderful in your life?</h3>
              <p>
                You can share your testimony privately with the church.
              </p>
              <p className="privacy-note">
                <ShieldCheck size={18} />
                Your testimony will not automatically be published.
              </p>
            </div>

            <Link to="/prayer" className="btn btn-primary">
              Share your testimony
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
