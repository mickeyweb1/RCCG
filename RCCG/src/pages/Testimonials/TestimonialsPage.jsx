
import { Link } from 'react-router-dom'
<<<<<<< HEAD
import { ArrowRight, ShieldCheck } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
=======
import { ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import EmptyContent from '../../components/common/EmptyContent.jsx'
>>>>>>> 02d4c1fbfee3e35afcb1da541b682fd3b2a8649b
import './TestimonialsPage.css'

export default function TestimonialsPage() {
  return (
    <Layout>
      <PageIntro
<<<<<<< HEAD
        eyebrow="SHARED PRIVATELY"
        title="Testimonies"
        text="We receive personal testimonies privately and handle them with care."
      />

      <section className="section">
        <div className="container small-container text-center">
          <div className="info-panel">
            <div className="info-panel-icon">
              <ShieldCheck size={28} />
            </div>
            <Eyebrow>YOUR STORY IS PRIVATE</Eyebrow>
            <h2>Testimonies are not published here.</h2>
            <p className="body-large">
              If you choose to share a testimony, it is received privately by
              the church. Submissions are not displayed publicly or
              automatically published on this website.
            </p>
=======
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

>>>>>>> 02d4c1fbfee3e35afcb1da541b682fd3b2a8649b
            <Link to="/prayer" className="btn btn-primary">
              Share privately <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
