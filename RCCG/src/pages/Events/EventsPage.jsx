import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarCheck, CalendarDays } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import ProgrammeCard from '../../components/cards/ProgrammeCard.jsx'
import { useNow } from '../../utils/serviceHelpers.js'
import { getVisibleProgrammes, getPastProgrammes } from '../../utils/dateHelpers.js'
import './EventsPage.css'

export default function EventsPage() {
  const now = useNow(60_000)
  const upcoming = getVisibleProgrammes(now)
  const past = getPastProgrammes(now)

  const [activeTab, setActiveTab] = useState('upcoming')

  const selectedProgrammes =
    activeTab === 'upcoming' ? upcoming : past

  return (
    <Layout>
      <PageIntro
        eyebrow="LIFE TOGETHER"
        title="Church programmes & events"
        text="Stay informed about special services, gatherings and programmes at our church."
      />

      <section className="section">
        <div className="container">

          <div className="events-welcome">
            <div className="events-welcome-icon">
              <CalendarCheck size={32} />
            </div>

            <div className="events-welcome-copy">
              <Eyebrow>GROW TOGETHER</Eyebrow>
              <h2>Make every gathering meaningful.</h2>
              <p>
                Church is more than a Sunday gathering.
                Discover special programmes, opportunities
                for fellowship and moments to grow together.
              </p>
            </div>
          </div>

          <div className="events-heading">
            <div>
              <Eyebrow>STAY CONNECTED</Eyebrow>
              <h2>Programmes & events</h2>
              <p>
                Browse upcoming gatherings or revisit
                programmes that have already taken place.
              </p>
            </div>

            <span className="events-status">
              {upcoming.length} UPCOMING
            </span>
          </div>

          <div className="events-tabs">
            <button
              type="button"
              className={
                activeTab === 'upcoming'
                  ? 'events-tab is-active'
                  : 'events-tab'
              }
              aria-pressed={activeTab === 'upcoming'}
              onClick={() => setActiveTab('upcoming')}
            >
              Upcoming <span>{upcoming.length}</span>
            </button>

            <button
              type="button"
              className={
                activeTab === 'past'
                  ? 'events-tab is-active'
                  : 'events-tab'
              }
              aria-pressed={activeTab === 'past'}
              onClick={() => setActiveTab('past')}
            >
              Past programmes <span>{past.length}</span>
            </button>
          </div>

          {selectedProgrammes.length > 0 ? (
            <div className="pg-grid">
              {selectedProgrammes.map((programme) => (
                <ProgrammeCard
                  key={programme.id}
                  programme={programme}
                  now={now}
                />
              ))}
            </div>
          ) : (
            <div className="events-empty">
              <div className="events-empty-icon">
                <CalendarDays size={30} />
              </div>

              <h3>
                {activeTab === 'upcoming'
                  ? 'No upcoming events published yet.'
                  : 'No past programmes in the archive yet.'}
              </h3>

              <p>
                {activeTab === 'upcoming'
                  ? 'New programmes will appear here once confirmed by the church.'
                  : 'Completed programmes will remain available here after their end dates.'}
              </p>

              {activeTab === 'upcoming' && (
                <Link to="/contact" className="text-link">
                  Contact the church
                  <ArrowUpRight size={16} />
                </Link>
              )}
            </div>
          )}

          <div className="events-service-link">
            <div>
              <Eyebrow>JOIN US THIS WEEK</Eyebrow>
              <h3>Looking for our regular service times?</h3>
              <p>
                Find out when we gather for worship and fellowship.
              </p>
            </div>

            <Link to="/services" className="btn btn-primary">
              View weekly services
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </section>
    </Layout>
  )
}
