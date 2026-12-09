import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BookOpen, MapPin, Music, Users } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import SectionTitle from '../../components/common/SectionTitle.jsx'
import ServiceCard from '../../components/cards/ServiceCard.jsx'
import { church, mapsUrl } from '../../data/church.js'
import { services } from '../../data/services.js'
import { getNextService } from '../../utils/serviceHelpers.js'
import './ServicesPage.css'

export default function ServicesPage() {
  const [nextTitle] = useState(() => getNextService(Date.now()).service.title)

  return (
    <Layout>
      <PageIntro
        eyebrow="WORSHIP WITH US"
        title="There is a seat for you."
        text="We would be glad to welcome you at one of our weekly services."
      />

      <section className="section">
        <div className="container">
          <div className="service-grid service-grid-page">
            {services.map((service) => (
              <ServiceCard
                key={service.day}
                service={service}
                isNext={service.title === nextTitle}
              />
            ))}
          </div>

          <div className="note-panel">
            <div className="note-icon"><MapPin /></div>
            <div>
              <h3>Where we meet</h3>
              <p>{church.address}</p>
              <a className="text-link" href={mapsUrl} target="_blank" rel="noreferrer">
                Get directions <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="WHAT TO EXPECT"
            title="A warm welcome, every time."
            text="Whether it is your first visit or your hundredth, here is what you will find when we gather."
            centered
          />

          <div className="value-grid">
            <article className="value-card">
              <div className="feature-icon"><Music /></div>
              <h3>Worship</h3>
              <p>Praise and worship together as one church family, giving thanks to God.</p>
            </article>

            <article className="value-card">
              <div className="feature-icon"><BookOpen /></div>
              <h3>The Word</h3>
              <p>Teaching from the Bible to encourage you and help your faith grow.</p>
            </article>

            <article className="value-card">
              <div className="feature-icon"><Users /></div>
              <h3>Fellowship</h3>
              <p>Meet people, ask questions and find a community where you belong.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container small-container text-center">
          <Eyebrow>YOUR FIRST VISIT</Eyebrow>
          <h2>Come just as you are.</h2>
          <p className="body-large">
            You don't need to know everything or have everything figured out.
            Come and worship with us. We look forward to welcoming you.
          </p>

          <div className="services-cta">
            <Link to="/contact" className="btn btn-primary">
              Ask us a question <ArrowRight size={17} />
            </Link>

            <Link to="/live" className="btn btn-outline">
              Watch online
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
