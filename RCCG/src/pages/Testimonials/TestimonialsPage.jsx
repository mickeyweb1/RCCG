import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, Quote } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import EmptyContent from '../../components/common/EmptyContent.jsx'
import { testimonies } from '../../data/church.js'
import './TestimonialsPage.css'

export default function TestimonialsPage() {
  return (
    <Layout>
      <PageIntro
        eyebrow="STORIES OF FAITH"
        title="Testimonials"
        text="A space for members to share encouraging stories and testimonies."
      />

      <section className="section">
        <div className="container">
          {testimonies.length > 0 ? (
            <div className="testimony-grid">
              {testimonies.map((item) => (
                <article className="testimony-card" key={item.id}>
                  <Quote size={28} />

                  {item.title && <h3>{item.title}</h3>}

                  <p>{item.message}</p>

                  <footer>
                    <strong>{item.name}</strong>
                    {item.date && <span>{item.date}</span>}
                  </footer>
                </article>
              ))}
            </div>
          ) : (
            <EmptyContent
              icon={<MessageCircle size={27} />}
              title="Member stories will appear here"
              text="Submitted testimonials should be reviewed and approved by authorised church staff before publication."
            />
          )}

          <div className="testimony-cta">
            <div>
              <Eyebrow>SHARE WHAT GOD HAS DONE</Eyebrow>
              <h3>Has God been good to you?</h3>
              <p>Your story could encourage someone who needs hope today.</p>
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
