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
            <Link to="/prayer" className="btn btn-primary">
              Share privately <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
