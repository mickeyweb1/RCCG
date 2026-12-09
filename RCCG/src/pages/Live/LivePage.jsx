import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, AudioLines, Bell, CalendarDays, Check, CircleDollarSign, HandHeart, PlayCircle, Radio, Share2 } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import CountdownBoxes from '../../components/common/CountdownBoxes.jsx'
import { church, liveStream, heroMedia } from '../../data/church.js'
import { services } from '../../data/services.js'
import { useNow, getNextService, formatWat, downloadServiceCalendar } from '../../utils/serviceHelpers.js'
import { getLiveEmbedUrl } from '../../utils/dateHelpers.js'
import './LivePage.css'

function LiveOfflineStage({ service, start, inService }) {
  const now = useNow()
  const total = Math.max(0, Math.floor((start - now) / 1000))
  const dateText = formatWat(start, { weekday: 'long', month: 'short', day: 'numeric' })
  const timeText = formatWat(start, { hour: 'numeric', minute: '2-digit', hour12: true })

  return (
    <div className="live-offline">
      <img className="live-offline-bg" src={heroMedia.poster} alt="" />
      <span className={`live-status-pill ${inService ? 'is-live' : ''}`}>
        <span className="live-indicator" />
        {inService ? 'SERVICE IN PROGRESS' : 'NOT BROADCASTING'}
      </span>
      {inService ? (
        <>
          <h2>{service.title} is happening now.</h2>
          <p>The online stream will appear here as soon as the church media team connects it.</p>
        </>
      ) : (
        <>
          <h2>Our next broadcast starts in</h2>
          <CountdownBoxes total={total} />
          <p className="live-offline-when"><CalendarDays size={16} />{service.title} · {dateText} · {timeText} WAT</p>
        </>
      )}
      <div className="live-offline-actions">
        {!inService && (
          <button type="button" className="btn btn-gold" onClick={() => downloadServiceCalendar(service, start)}>
            <Bell size={17} />Remind me every week
          </button>
        )}
        <Link to="/sermons" className="btn btn-ghost">Watch past messages</Link>
      </div>
    </div>
  )
}

export default function LivePage() {
  const now = useNow(30_000)
  const { service, start, live: inService } = getNextService(now)

  const embedUrl = getLiveEmbedUrl(liveStream)
  const [shared, setShared] = useState(false)

  const dateText = formatWat(start, { weekday: 'long', month: 'short', day: 'numeric' })
  const timeText = formatWat(start, { hour: 'numeric', minute: '2-digit', hour12: true })

  const status = embedUrl
    ? inService
      ? { key: 'live', label: 'LIVE NOW' }
      : { key: 'ready', label: 'WATCH HERE' }
    : inService
      ? { key: 'live', label: 'SERVICE IN PROGRESS' }
      : { key: 'soon', label: 'NOT BROADCASTING' }

  const platformLinks = [
    liveStream.youtubeChannelUrl && ['YouTube', liveStream.youtubeChannelUrl],
    liveStream.facebookPageUrl && ['Facebook', liveStream.facebookPageUrl],
  ].filter(Boolean)

  const handleShare = async () => {
    const url = window.location.href

    try {
      if (navigator.share) {
        await navigator.share({
          title: `${church.shortName} · Live`,
          text: 'Join our church livestream.',
          url,
        })
        return
      }

      await navigator.clipboard.writeText(url)
      setShared(true)
      setTimeout(() => setShared(false), 2200)
    } catch {
      // The person cancelled sharing, or the browser blocked it.
    }
  }

  return (
    <Layout>
      <PageIntro
        eyebrow="WATCH WITH US"
        title="Church livestream"
        text="Join our worship services online, wherever you are, whenever we are broadcasting."
      />

      <section className="section live-section">
        <div className="container">
          <div className="live-layout">

            <div className="live-stage" role="region" aria-label="Church livestream">
              <div className={`live-player ${embedUrl ? '' : 'is-offline'}`}>
                {embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title={`${church.shortName} livestream`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <LiveOfflineStage
                    service={service}
                    start={start}
                    inService={inService}
                  />
                )}
              </div>

              <div className="live-meta">
                <div className="live-meta-info">
                  <span className={`live-chip is-${status.key}`}>
                    {status.key === 'live' && <span className="live-indicator" />}
                    {status.label}
                  </span>

                  <h2>
                    {inService ? `${service.title} is on now` : `Next: ${service.title}`}
                  </h2>

                  <p>
                    <CalendarDays size={16} />
                    {dateText} · {timeText} WAT
                  </p>
                </div>

                <div className="live-meta-actions">
                  <button
                    type="button"
                    className="live-action"
                    onClick={() => downloadServiceCalendar(service, start)}
                  >
                    <Bell size={17} />
                    Remind me
                  </button>

                  <button type="button" className="live-action" onClick={handleShare}>
                    {shared ? <Check size={17} /> : <Share2 size={17} />}
                    {shared ? 'Link copied' : 'Share'}
                  </button>
                </div>
              </div>

              {platformLinks.length > 0 && (
                <div className="live-platforms">
                  <span>Also watch on</span>

                  {platformLinks.map(([name, url]) => (
                    <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                      {name}
                      <ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <aside className="live-side">
              <div className="live-card">
                <div className="live-card-heading">
                  <Radio size={19} />
                  <h3>Broadcast schedule</h3>
                </div>

                <div className="live-schedule">
                  {services.map((item) => {
                    const isNext = item.title === service.title

                    return (
                      <div
                        key={item.day}
                        className={`live-schedule-row ${isNext ? 'is-next' : ''}`}
                      >
                        <div>
                          <strong>{item.day}</strong>
                          <span>{item.time}</span>
                        </div>

                        {isNext && (
                          <em>{inService ? 'ON NOW' : 'NEXT'}</em>
                        )}
                      </div>
                    )
                  })}
                </div>

                <p className="live-note">All times are West Africa Time (WAT).</p>
              </div>

              <div className="live-card">
                <div className="live-card-heading">
                  <PlayCircle size={19} />
                  <h3>How to join</h3>
                </div>

                <ol className="live-steps">
                  <li>Open this page a few minutes before the service starts.</li>
                  <li>Press play on the video player above.</li>
                  <li>Tap “Remind me” to get a weekly reminder on your phone.</li>
                </ol>
              </div>
            </aside>
          </div>

          <div className="live-links">
            <Link to="/prayer" className="live-link-card">
              <span className="live-link-icon"><HandHeart size={22} /></span>
              <div>
                <h3>Need prayer?</h3>
                <p>Send us your prayer request and we will stand with you.</p>
              </div>
              <ArrowRight size={18} />
            </Link>

            <Link to="/sermons" className="live-link-card">
              <span className="live-link-icon"><AudioLines size={22} /></span>
              <div>
                <h3>Missed a service?</h3>
                <p>Listen to past messages whenever it suits you.</p>
              </div>
              <ArrowRight size={18} />
            </Link>

            <Link to="/giving" className="live-link-card">
              <span className="live-link-icon"><CircleDollarSign size={22} /></span>
              <div>
                <h3>Partner with us</h3>
                <p>Support the work of the church through your giving.</p>
              </div>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
