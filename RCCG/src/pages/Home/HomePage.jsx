import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, AudioLines, CalendarDays, HandHeart, PlayCircle, Pause, Play, MapPin, Clock3, Users, CircleDollarSign } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import SectionTitle from '../../components/common/SectionTitle.jsx'
import CountdownBoxes from '../../components/common/CountdownBoxes.jsx'
import ServiceCard from '../../components/cards/ServiceCard.jsx'
import FeatureCard from '../../components/cards/FeatureCard.jsx'
import ProgrammeCard from '../../components/cards/ProgrammeCard.jsx'
import { church, mapsUrl, heroMedia } from '../../data/church.js'
import { services } from '../../data/services.js'
import { useNow, getNextService, formatWat } from '../../utils/serviceHelpers.js'
import { getVisibleProgrammes } from '../../utils/dateHelpers.js'
import './HomePage.css'

function HeroMedia() {
  const videoRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [reducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <>
      <div className="hero-media" aria-hidden="true">
        <img className="hero-media-poster" src={heroMedia.poster} alt="" />

        {!reducedMotion && (
          <video
            ref={videoRef}
            className={`hero-media-video ${ready ? 'is-ready' : ''}`}
            poster={heroMedia.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onCanPlay={() => setReady(true)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            {heroMedia.sources.map((source) => (
              <source key={source.src} src={source.src} type={source.type} />
            ))}
          </video>
        )}

        <div className="hero-media-scrim" />
      </div>

      {!reducedMotion && ready && (
        <button
          type="button"
          className="hero-video-toggle"
          onClick={toggle}
          aria-label={playing ? 'Pause background video' : 'Play background video'}
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
      )}
    </>
  )
}

function NextServiceCard() {
  const now = useNow()
  const { service, start, live } = getNextService(now)

  const total = Math.max(0, Math.floor((start - now) / 1000))

  const dateText = formatWat(start, { weekday: 'long', month: 'short', day: 'numeric' })
  const timeText = formatWat(start, { hour: 'numeric', minute: '2-digit', hour12: true })

  return (
    <aside className="next-service" aria-label="Next church service">
      <span className="next-service-kicker">
        {live ? (
          <><span className="live-indicator" /> HAPPENING NOW</>
        ) : (
          'NEXT SERVICE · STARTS IN'
        )}
      </span>

      <h2>{service.title}</h2>
      <p className="next-service-when"><CalendarDays size={16} />{dateText} · {timeText} WAT</p>

      {live ? (
        <Link className="btn btn-gold next-service-live" to="/live">
          Join online <ArrowRight size={17} />
        </Link>
      ) : (
        <CountdownBoxes total={total} />
      )}

      <a className="next-service-link" href={mapsUrl} target="_blank" rel="noreferrer">
        <MapPin size={15} /> Get directions <ArrowUpRight size={15} />
      </a>
    </aside>
  )
}

function QuickActions() {
  return (
    <div className="quick-actions-bar">
      <div className="container">
        <nav className="quick-actions" aria-label="Quick links">
          <Link to="/live" className="quick-pill pill-live"><span className="live-indicator" />Watch live</Link>
          <Link to="/sermons" className="quick-pill"><AudioLines size={17} />Sermons</Link>
          <Link to="/prayer" className="quick-pill"><HandHeart size={17} />Prayer request</Link>
          <Link to="/giving" className="quick-pill pill-give"><CircleDollarSign size={17} />Give</Link>
          <Link to="/contact" className="quick-pill"><MapPin size={17} />Plan your visit</Link>
        </nav>
      </div>
    </div>
  )
}

function UpcomingProgrammesSection() {
  const now = useNow(60_000)
  const visible = getVisibleProgrammes(now).slice(0, 2)

  const placeholder = {
    id: 'coming-soon',
    title: 'Our next programme will be announced soon.',
    dateLabel: 'Date to be announced',
    description:
      'Stay connected with us. Details of our next special programme and its official flyer will be published here.',
    venue: church.shortName,
  }

  const programmes = visible.length ? visible : [placeholder]

  return (
    <section className="section pg-section">
      <div className="container">
        <div className="pg-heading">
          <div>
            <Eyebrow>WHAT'S HAPPENING</Eyebrow>
            <h2>Upcoming programmes.</h2>
            <p>
              Be part of our special gatherings, conventions and
              outreaches. Find out what's coming up and download
              the official flyers.
            </p>
          </div>

          <Link to="/events" className="text-link">
            All programmes
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="pg-grid">
          {programmes.map((programme) => (
            <ProgrammeCard key={programme.id} programme={programme} now={now} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  const [nextTitle] = useState(() => getNextService(Date.now()).service.title)

  return <Layout>
    <section className="hero-premium">
      <HeroMedia />

      <div className="container hero-premium-grid">
        <div className="hero-premium-copy">
          <Eyebrow><span className="eyebrow-dot" /> RCCG · REDEEM LION OF JUDAH PARISH</Eyebrow>
          <h1>Come as you are.<br /><em>Grow in faith.</em></h1>
          <p className="hero-lead">Welcome to {church.shortName}. We are a church family where you can worship, connect with others and grow in your walk with God.</p>

          <blockquote className="hero-scripture">
            <p>Jesus Christ the same yesterday, and to day, and for ever.</p>
            <cite>HEBREWS 13:8</cite>
          </blockquote>

          <div className="hero-actions">
            <Link className="btn btn-gold" to="/services">Plan your visit <ArrowRight size={17} /></Link>
            <Link className="btn btn-ghost" to="/about">Discover our church</Link>
          </div>
        </div>

        <NextServiceCard />
      </div>

      <QuickActions />
    </section>

    <section className="section"><div className="container welcome-grid">
      <div className="welcome-visual">
        <figure className="welcome-photo-frame">
          <img
            className="welcome-photo"
            src="https://images.pexels.com/photos/29422232/pexels-photo-29422232.jpeg?cs=srgb&dl=pexels-andrew-degarde-148550826-29422232.jpg&fm=jpg"
            alt="A congregation listening during a church service"
            loading="lazy"
            decoding="async"
          />

          <figcaption className="photo-credit">
            Illustrative stock photo · Andrew DeGarde / Pexels
          </figcaption>
        </figure>

        <div className="welcome-stamp">RCCG<br /><b>RLJ</b><br />OTA</div>
      </div>

      <div className="welcome-copy"><Eyebrow>WELCOME TO OUR CHURCH</Eyebrow><h2>A community built on<br /><em>faith and love.</em></h2><p>At {church.shortName}, our desire is to create a place where people can encounter God, build meaningful relationships and find encouragement for everyday life.</p><p>Whether you are visiting for the first time or have been part of the church family for years, there is a place for you here.</p><div className="pastor-sign"><span className="pastor-avatar"><Users size={21} /></span><span><b>{church.pastor}</b><small>Parish Pastor</small></span></div><Link to="/about" className="text-link">Learn more about us <ArrowUpRight size={16} /></Link></div>
    </div></section>

    <section className="section section-dark"><div className="container"><SectionTitle eyebrow="JOIN US THIS WEEK" title="Gather with us" text="There is something special about worshipping and growing together. Find a service time that works for you." centered /><div className="service-grid">{services.map((service) => <ServiceCard key={service.day} service={service} isNext={service.title === nextTitle} />)}</div><div className="center-action"><Link to="/services" className="btn btn-outline">View service information <ArrowRight size={17} /></Link></div></div></section>

    <UpcomingProgrammesSection />

    <section className="section"><div className="container"><SectionTitle eyebrow="EXPLORE OUR CHURCH" title="Stay connected" text="Find messages, church programmes and ways to take part in the life of our church." centered /><div className="feature-grid">
      <FeatureCard icon={<PlayCircle />} title="Sermons & messages" text="Watch or listen to messages and revisit teachings from our services." to="/sermons" link="Explore sermons" />
      <FeatureCard icon={<CalendarDays />} title="Events & programmes" text="Find information about special services and upcoming church programmes." to="/events" link="See events" />
      <FeatureCard icon={<HandHeart />} title="Prayer & giving" text="Share a prayer request or find out how to support the work of the church." to="/prayer" link="Connect with us" />
    </div></div></section>

    <section className="visit-cta"><div className="container visit-cta-inner"><div><Eyebrow>WE WOULD LOVE TO MEET YOU</Eyebrow><h2>Your next Sunday<br />could feel like home.</h2><p>Join us for worship and fellowship. There is a warm welcome waiting for you.</p></div><div className="visit-cta-side"><div className="cta-detail"><Clock3 /><span><b>Sunday Worship</b><small>9:00 AM – 12:30 PM</small></span></div><div className="cta-detail"><MapPin /><span><b>Find us in Ota</b><small>Ogun State, Nigeria</small></span></div><Link className="btn btn-white" to="/contact">Plan your visit <ArrowRight size={17} /></Link></div></div></section>
  </Layout>
}
