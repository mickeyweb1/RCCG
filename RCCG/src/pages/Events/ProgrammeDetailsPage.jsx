import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronRight, Clock3, Globe, MapPin, Megaphone, User } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import { upcomingProgrammes } from '../../data/programmes.js'
import { useNow } from '../../utils/serviceHelpers.js'
import { watDateString, getProgrammeStatus } from '../../utils/dateHelpers.js'
import './ProgrammeDetailsPage.css'

export default function ProgrammeDetailsPage() {
  const { eventId } = useParams()
  const now = useNow(60_000)

  const programme = upcomingProgrammes.find(
    (item) => item.id === eventId
  )

  if (!programme) {
    return (
      <Layout>
        <PageIntro
          eyebrow="PROGRAMME NOT FOUND"
          title="We couldn't find that programme."
          text="The programme may have been removed or the link may be incorrect."
        />

        <section className="section">
          <div className="container text-center">
            <Link to="/events" className="btn btn-primary">
              Back to programmes
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </Layout>
    )
  }

  const completed =
    (programme.endDate || programme.startDate) < watDateString(now)

  const status = getProgrammeStatus(programme, now)

  const details = [
    [CalendarDays, 'Date', programme.date || programme.dateLabel],
    [Clock3, 'Time', programme.time],
    [MapPin, 'Venue', programme.venue],
    [User, 'Minister', programme.minister],
    [Globe, 'Participation', programme.audience],
    [Megaphone, 'Focus', programme.focus],
  ].filter(([, value]) => value)

  return (
    <Layout>
      <PageIntro
        eyebrow="PROGRAMME DETAILS"
        title={programme.title}
        text={programme.description || 'Find the details for this church programme.'}
      />

      <section className="section">
        <div className="container">

          <Link to="/events" className="programme-detail-back">
            <ChevronRight size={16} />
            All programmes & events
          </Link>

          <div className="programme-detail-layout">

            <article className="programme-detail-main">

              {completed ? (
                <span className="pg-badge">
                  COMPLETED PROGRAMME
                </span>
              ) : status.label ? (
                <span className={
                  status.key === 'live'
                    ? 'pg-badge pg-badge-live'
                    : 'pg-badge'
                }>
                  {status.label}
                </span>
              ) : null}

              {programme.theme && (
                <div className="programme-detail-theme">
                  <span>THEME</span>
                  <h2>{programme.theme}</h2>
                </div>
              )}

              {programme.themeVerse && (
                <p className="programme-detail-scripture">
                  Scripture: {programme.themeVerse}
                </p>
              )}

              <h2>About this programme</h2>

              <p>
                {programme.description ||
                  'More information will be announced by the church.'}
              </p>

              {programme.sourceUrl && (
                <a
                  href={programme.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary programme-detail-source"
                >
                  Visit official RCCG website
                  <ArrowUpRight size={16} />
                </a>
              )}

            </article>

            <aside className="programme-detail-sidebar">
              <h2>Event information</h2>

              {details.map(([Icon, label, value]) => (
                <div className="programme-detail-row" key={label}>
                  <Icon size={18} />

                  <div>
                    <span>{label}</span>
                    <p>{value}</p>
                  </div>
                </div>
              ))}

              <Link to="/events" className="programme-detail-all">
                Browse all programmes
                <ArrowRight size={16} />
              </Link>
            </aside>

          </div>
        </div>
      </section>
    </Layout>
  )
}
