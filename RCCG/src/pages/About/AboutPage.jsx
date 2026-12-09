import { Church } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import { church } from '../../data/church.js'
import './AboutPage.css'

export default function AboutPage() {
  return (
    <Layout>
      <PageIntro
        eyebrow="GET TO KNOW US"
        title="Who We Are"
        text="Discover the history, mission, vision and beliefs of Redeem Lion of Judah Parish."
      />

      <section className="section about-anchor" id="history">
        <div className="container split-content">
          <div>
            <Eyebrow>OUR HISTORY</Eyebrow>
            <h2>Our story and journey.</h2>

            <p>
              This section will tell the story of Redeem Lion of Judah
              Parish, including its beginnings, growth and important
              milestones.
            </p>

            <p>
              The official history will be added after it has been
              provided and approved by the church leadership.
            </p>
          </div>

          <div className="info-panel">
            <div className="info-panel-icon">
              <Church size={28} />
            </div>

            <h3>Redeem Lion of Judah Parish</h3>
            <p>The Redeemed Christian Church of God</p>

            <span className="muted-label">PARISH PASTOR</span>
            <strong>{church.pastor}</strong>
          </div>
        </div>
      </section>

      <section className="section section-soft about-anchor" id="mission-vision">
        <div className="container small-container text-center">
          <Eyebrow>OUR MISSION & VISION</Eyebrow>

          <h2>Our purpose and direction.</h2>

          <p className="body-large">
            This section will explain the parish's mission, vision
            and the goals that guide its work.
          </p>

          <p className="placeholder-note">
            Official mission and vision statements will be supplied
            by the church leadership.
          </p>
        </div>
      </section>

      <section className="section about-anchor" id="beliefs">
        <div className="container small-container text-center">
          <Eyebrow>OUR BELIEFS</Eyebrow>

          <h2>What we believe.</h2>

          <p className="body-large">
            This section will explain the biblical and doctrinal
            beliefs upheld by the church.
          </p>

          <p className="placeholder-note">
            The official statement of faith will be added after
            confirmation by the church leadership.
          </p>
        </div>
      </section>
    </Layout>
  )
}
