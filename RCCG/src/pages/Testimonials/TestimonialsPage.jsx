import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import './TestimonialsPage.css'

export default function TestimonialsPage() {
  return (
    <Layout>
      <PageIntro
        eyebrow="SHARED PRIVATELY"
        title="Testimonies"
        text="We welcome you to share what God has done in your life with the church."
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
              Testimonies shared through the website are received privately by
              the church. They are not displayed publicly or automatically
              published.
            </p>
            <Link to="/prayer" className="btn btn-primary">
              Share your testimony privately <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
