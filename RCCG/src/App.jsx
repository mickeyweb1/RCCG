import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, ArrowUpRight, AudioLines, CalendarDays, Check,
  ChevronRight, Church, Clock3, Cross, HandHeart, Headphones,
  Image as ImageIcon, MapPin, Menu, MessageCircle, Pause, Play, PlayCircle, ShieldCheck,
  Users, X, Bell, FileText, Settings, Activity, Eye,
  Plus, UploadCloud, CircleDollarSign, CalendarCheck, LockKeyhole, Send, Download,
  User, Globe, Megaphone, Maximize2,
} from 'lucide-react'
import {
  BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams
} from 'react-router-dom'
import './App.css'
import './home-premium.css'
import './programmes.css'
import churchLogo from './assets/logo.jpg'

// Replace these details only after the church confirms the final public information.
const church = {
  name: 'RCCG Redeem Lion of Judah Parish',
  shortName: 'Redeem Lion of Judah',
  denomination: 'The Redeemed Christian Church of God',
  pastor: 'Pastor Olumuyiwa Oyenaiya',
  address: '2 Babatunde Street, Ali Shiba, Sanyo, Ota, Ogun State, Nigeria',
}

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(church.address)}`

// dayIndex: 0 = Sunday ... 6 = Saturday. Times are West Africa Time (WAT, UTC+1).
const services = [
  { day: 'Tuesday', dayIndex: 2, hour: 18, minute: 0, durationMin: 120, title: 'Tuesday Service', time: '6:00 PM – 8:00 PM', description: 'A time to gather, worship and grow in the Word.' },
  { day: 'Thursday', dayIndex: 4, hour: 18, minute: 0, durationMin: 120, title: 'Thursday Service', time: '6:00 PM – 8:00 PM', description: 'Join us for fellowship and spiritual growth.' },
  { day: 'Sunday', dayIndex: 0, hour: 9, minute: 0, durationMin: 210, title: 'Sunday Worship Service', time: '9:00 AM – 12:30 PM', description: 'Come together for worship, teaching and fellowship.' },
]

// ---------------------------------------------------------------------------
// UPCOMING PROGRAMMES  (the cards on the home page and the Events page)
//
// To add a programme: copy one block, change the details, and save the flyer image
// in  public/flyers/  (for example public/flyers/my-programme.jpg).
// Required: id, title, dateLabel, startDate (YYYY-MM-DD). endDate is optional for 1-day events.
// Optional: category, theme, themeVerse, time, venue, minister, audience, focus,
//           description, flyerUrl, learnMoreUrl.
// Programmes disappear by themselves the day after their endDate.
// ---------------------------------------------------------------------------
const upcomingProgrammes = [
 {
  id: 'holy-ghost-congress-2026',
  title: 'Holy Ghost Congress 2026',
  theme: 'The Lord of Hosts',
  category: 'MAJOR RCCG EVENT',
  startDate: '2026-12-07',
  endDate: '2026-12-12',
  date: '7–12 December 2026',
  time: 'Multiple daily sessions',
  venue: 'Redemption City, KM 46 Lagos–Ibadan Expressway',
  description:
    'Join the Redeemed Christian Church of God for the 2026 Holy Ghost Congress.',
  sourceUrl: 'https://www.rccg.org/',
  flyerUrl: null,
},
  
{
  id: 'lets-go-a-fishing-2026',
  title: "Let's Go A Fishing",
  dateLabel: '22nd – 27th December 2026',
  date: '22–27 December 2026',
  startDate: '2026-12-22',
  endDate: '2026-12-27',
  theme: 'Great Joy',
  themeVerse: 'Acts 8:8, Luke 2:10–11',
  audience: 'All parishes, areas, zones, provinces, regions & continents',
  focus: 'Evangelism outreach',
  description: 'A special RCCG evangelism outreach.',
  sourceUrl: 'https://www.rccg.org/',
  flyerUrl: null,
},

]

// Hero background. The video loads the first source that works; the photo shows while it loads
// (and is used as the fallback). To use the church's own footage, add it to public/videos/
// and put { src: '/videos/hero.mp4', type: 'video/mp4' } first in the sources list.
const heroMedia = {
  poster: 'https://images.pexels.com/photos/34595035/pexels-photo-34595035.jpeg?cs=srgb&dl=pexels-caleboquendo-34595035.jpg&fm=jpg',
  sources: [
    { src: 'https://assets.mixkit.co/videos/24119/24119-720.mp4', type: 'video/mp4' },
    { src: 'https://assets.mixkit.co/videos/24119/24119-360.mp4', type: 'video/mp4' },
  ],
}

/* ---------- Next-service countdown helpers ---------- */
const WAT_OFFSET_MS = 60 * 60 * 1000
const DAY_MS = 24 * 60 * 60 * 1000

function getNextService(nowMs) {
  const wat = new Date(nowMs + WAT_OFFSET_MS)
  const todayStart = Date.UTC(wat.getUTCFullYear(), wat.getUTCMonth(), wat.getUTCDate())
  const today = wat.getUTCDay()

  let live = null
  let upcoming = null

  for (const service of services) {
    const daysAhead = (service.dayIndex - today + 7) % 7
    let start = todayStart + daysAhead * DAY_MS + (service.hour * 60 + service.minute) * 60000 - WAT_OFFSET_MS
    const end = start + service.durationMin * 60000

    if (nowMs >= end) start += 7 * DAY_MS

    if (nowMs >= start) {
      live = { service, start }
    } else if (!upcoming || start < upcoming.start) {
      upcoming = { service, start }
    }
  }

  return live ? { ...live, live: true } : { ...upcoming, live: false }
}

const formatWat = (ms, options) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Lagos', ...options }).format(new Date(ms))

function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])

  return now
}

/* ---------- Programme helpers ---------- */
const watDateString = (nowMs) => new Date(nowMs + WAT_OFFSET_MS).toISOString().slice(0, 10)
const isoDayNumber = (iso) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / DAY_MS)

// Programmes that have not finished yet, soonest first.
function getVisibleProgrammes(nowMs) {
  const today = watDateString(nowMs)

  return upcomingProgrammes
    .filter((programme) => (programme.endDate || programme.startDate) >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
}

function getPastProgrammes(nowMs) {
  const today = watDateString(nowMs)

  return upcomingProgrammes
    .filter((programme) => (programme.endDate || programme.startDate) < today)
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
}


function getProgrammeStatus(programme, nowMs) {
  if (!programme.startDate) {
    return { key: 'none', label: '' }
  }

  const today = watDateString(nowMs)
  const end = programme.endDate || programme.startDate

  // First day of the programme
  if (programme.startDate === today) {
    return { key: 'today', label: 'TODAY' }
  }

  // Programme started earlier and is still running
  if (programme.startDate < today && end >= today) {
    return { key: 'live', label: 'HAPPENING NOW' }
  }

  const untilStart =
    isoDayNumber(programme.startDate) - isoDayNumber(today)

  if (untilStart === 1) {
    return { key: 'soon', label: 'STARTS TOMORROW' }
  }

  if (untilStart > 1 && untilStart <= 21) {
    return { key: 'soon', label: `IN ${untilStart} DAYS` }
  }

  return { key: 'later', label: '' }
}


// Scrolls to the top on every page change, and to #sections (e.g. /about#history).
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}

// Dropdown that closes on outside click, Escape key, or after a link is chosen.
function NavDropdown({ label, children }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false)
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <div ref={ref} className={`nav-dropdown ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="nav-link nav-dropdown-trigger"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <span className="dropdown-caret" aria-hidden="true">⌄</span>
      </button>

      <div className="nav-dropdown-menu" onClick={() => setOpen(false)}>
        {children}
      </div>
    </div>
  )
}

function Brand({ light = false }) {
  return (
    <Link
      to="/"
      className={`brand ${light ? 'brand-light' : ''}`}
      aria-label="Redeem Lion of Judah home"
    >
      <span className="brand-mark">
        <img
          src={churchLogo}
          alt=""
          className="brand-logo"
        />
      </span>

      <span className="brand-copy">
        <strong>REDEEM LION OF JUDAH</strong>
        <small>RCCG PARISH · OTA, OGUN STATE</small>
      </span>
    </Link>
  )
}

function Header() {
  
const [menuOpen, setMenuOpen] = useState(false)
const navRef = useRef(null)

useEffect(() => {
  if (!menuOpen) return

  const handleOutsideClick = (event) => {
    if (navRef.current && !navRef.current.contains(event.target)) {
      setMenuOpen(false)
    }
  }

  const handleEscape = (event) => {
    if (event.key === 'Escape') {
      setMenuOpen(false)
    }
  }

  const handleResize = () => {
    if (window.innerWidth > 980) {
      setMenuOpen(false)
    }
  }

  document.addEventListener('pointerdown', handleOutsideClick)
  document.addEventListener('keydown', handleEscape)
  window.addEventListener('resize', handleResize)

  return () => {
    document.removeEventListener('pointerdown', handleOutsideClick)
    document.removeEventListener('keydown', handleEscape)
    window.removeEventListener('resize', handleResize)
  }
}, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  const navClass = (extra = '') => ({ isActive }) =>
    `nav-link ${extra} ${isActive ? 'active' : ''}`.replace(/\s+/g, ' ').trim()

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            <Clock3 size={14} />
            Sunday worship: 9:00 AM – 12:30 PM
          </span>

          <a href={mapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={14} />
            Ota, Ogun State
          </a>
        </div>
      </div>

      <header className="site-header">
       <div className="container nav-wrap" ref={navRef}>
          <Brand />

          <div className="mobile-header-actions">
            <NavLink
              to="/giving"
              onClick={closeMenu}
              className={({ isActive }) =>
                `mobile-header-action mobile-give ${isActive ? 'active' : ''}`
              }
            >
              Give
            </NavLink>

            <NavLink
              to="/live"
              onClick={closeMenu}
              className={({ isActive }) =>
                `mobile-header-action mobile-live ${isActive ? 'active' : ''}`
              }
            >
              <span className="live-indicator" />
              Live
            </NavLink>
          </div>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav
            className={`main-nav ${menuOpen ? 'nav-open' : ''}`}
            aria-label="Main navigation"
          >
            <NavLink to="/" end onClick={closeMenu} className={navClass()}>
              Home
            </NavLink>

            <NavDropdown label="Who We Are">
              <Link to="/about" onClick={closeMenu}>Overview</Link>
              <Link to="/about#history" onClick={closeMenu}>Our History</Link>
              <Link to="/about#mission-vision" onClick={closeMenu}>Mission &amp; Vision</Link>
              <Link to="/about#beliefs" onClick={closeMenu}>Our Beliefs</Link>
            </NavDropdown>

            <NavDropdown label="Programmes">
              <Link to="/services" onClick={closeMenu}>Weekly Services</Link>
              <Link to="/events" onClick={closeMenu}>Upcoming Programmes &amp; Events</Link>
            </NavDropdown>

            <NavLink to="/sermons" onClick={closeMenu} className={navClass()}>
              Sermons
            </NavLink>

            <NavLink to="/contact" onClick={closeMenu} className={navClass()}>
              Connect
            </NavLink>

            <NavLink to="/prayer" onClick={closeMenu} className={navClass()}>
              Prayer Request
            </NavLink>

            <NavLink to="/giving" onClick={closeMenu} className={navClass('nav-give')}>
              Give
            </NavLink>

            <NavLink to="/live" onClick={closeMenu} className={navClass('nav-live')}>
              <span className="live-indicator" />
              Live
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  )
}

function Footer() {
  return <footer className="site-footer"><div className="container footer-main">
    <div><Brand light /><p className="footer-about-text">A church community committed to worship, the Word of God, prayer and fellowship.</p></div>
    <div><h3>Explore</h3><div className="footer-links"><Link to="/about">About the church</Link><Link to="/sermons">Sermons</Link><Link to="/events">Events</Link><Link to="/gallery">Gallery</Link></div></div>
    <div><h3>Connect</h3><div className="footer-links"><Link to="/prayer">Prayer requests</Link><Link to="/giving">Online giving</Link><Link to="/contact">Contact us</Link></div></div>
    <div><h3>Visit us</h3><p className="footer-address"><MapPin size={15} />{church.address}</p><p className="footer-address"><Clock3 size={15} />Sunday worship · 9:00 AM</p></div>
  </div><div className="footer-bottom"><div className="container"><span>© {new Date().getFullYear()} {church.name}</span><span>Website concept preview · MicklyWeb</span></div></div></footer>
}

function Layout({ children }) { return <><Header /><main>{children}</main><Footer /></> }
function Eyebrow({ children }) { return <span className="eyebrow">{children}</span> }
function PageIntro({ eyebrow, title, text }) { return <section className="page-intro"><div className="container"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{text}</p><div className="breadcrumbs"><Link to="/">Home</Link><ChevronRight size={14} />{title}</div></div></section> }
function SectionTitle({ eyebrow, title, text, centered = false }) { return <div className={`section-title ${centered ? 'text-center' : ''}`}><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2><p>{text}</p></div> }

function ServiceCard({ service, isNext = false }) {
  return <article className={`service-card ${isNext ? 'is-next' : ''}`}>{isNext && <span className="next-badge">NEXT UP</span>}<div className="service-icon"><Church size={23} /></div><span className="service-day">{service.day}</span><h3>{service.title}</h3><div className="service-time"><Clock3 size={16} />{service.time}</div><p>{service.description}</p></article>
}

function FeatureCard({ icon, title, text, to, link }) {
  return <article className="feature-card"><div className="feature-icon">{icon}</div><h3>{title}</h3><p>{text}</p><Link to={to} className="text-link">{link} <ArrowUpRight size={16} /></Link></article>
}

/* ---------- Home page: hero pieces ---------- */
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
  const parts = [
    ['Days', Math.floor(total / 86400)],
    ['Hours', Math.floor((total % 86400) / 3600)],
    ['Min', Math.floor((total % 3600) / 60)],
    ['Sec', total % 60],
  ]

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
        <div className="countdown" role="timer">
          {parts.map(([label, value]) => (
            <div className="countdown-box" key={label}>
              <strong>{String(value).padStart(2, '0')}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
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


function ProgrammeCard({ programme, now }) {
  const status = getProgrammeStatus(programme, now)

  const chips = [
    programme.time && [Clock3, programme.time],
    programme.venue && [MapPin, programme.venue],
    programme.minister && [User, programme.minister],
    programme.audience && [Globe, programme.audience],
    programme.focus && [Megaphone, programme.focus],
  ].filter(Boolean)

  const flyerUrl = programme.flyerUrl || null
  const sourceUrl = programme.sourceUrl || null

  return (
    <article className="pg-card">
      <div className="programme-flyer-column">
        {flyerUrl ? (
          <div className="pg-flyer">
            <img
              src={flyerUrl}
              alt={`${programme.title} flyer`}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = 'none'
              }}
            />
          </div>
        ) : (
          <div className="programme-flyer-placeholder">
            <span className="flyer-brand">
              THE REDEEMED CHRISTIAN CHURCH OF GOD
            </span>

            <div className="flyer-decoration">
              <span>2026</span>
              <h3>
                {programme.theme || programme.title}
              </h3>
              <div className="flyer-gold-line" />
              <p>{programme.category || 'CHURCH PROGRAMME'}</p>
            </div>

            <div className="flyer-date">
              <strong>
                {programme.startDate
                  ? new Date(`${programme.startDate}T00:00:00`).getDate()
                  : ''}
              </strong>
              <span>{programme.date || programme.dateLabel || 'DATE TO BE ANNOUNCED'}</span>
            </div>

            <span className="flyer-footer">
              {programme.venue || church.shortName}
            </span>
          </div>
        )}

        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="programme-download"
          >
            <Download size={17} />
            View official programme
            <ArrowUpRight size={15} />
          </a>
        )}
      </div>

      <div className="pg-body">
        {status.label && (
          <span className={`pg-badge ${status.key === 'live' ? 'pg-badge-live' : ''}`}>
            {status.label}
          </span>
        )}

        <span className="pg-date">
          {programme.date || programme.dateLabel || 'Date to be announced'}
        </span>

        <h3 className="pg-title">{programme.title}</h3>

        {programme.theme && (
          <p className="pg-theme">
            Theme: <strong>{programme.theme}</strong>
          </p>
        )}

        {programme.themeVerse && (
          <p className="pg-description">
            Scripture: {programme.themeVerse}
          </p>
        )}

        {programme.description && (
          <p className="pg-description">
            {programme.description}
          </p>
        )}

        {chips.length > 0 && (
          <div className="pg-chips">
            {chips.map(([Icon, value], index) => (
              <div className="pg-chip" key={index}>
                <Icon size={17} />
                <span>{value}</span>
              </div>
            ))}
          </div>
        )}

  <div className="pg-actions">
  <Link
    to={programme.id === 'coming-soon' ? '/events' : `/events/${programme.id}`}
    className="pg-learn"
  >
    {programme.id === 'coming-soon'
      ? 'View all programmes'
      : 'View event details'}
    <ArrowRight size={16} />
  </Link>

  {programme.learnMoreUrl && (
    <a
      href={programme.learnMoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="pg-learn"
    >
      Official details <ArrowUpRight size={16} />
    </a>
  )}
</div>
      </div>
    </article>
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

function HomePage() {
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

function AboutPage() {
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

function ServicesPage() {
  return <Layout><PageIntro eyebrow="WORSHIP WITH US" title="There is a seat for you." text="We would be glad to welcome you at one of our weekly services." /><section className="section"><div className="container"><div className="service-grid service-grid-page">{services.map((service) => <ServiceCard key={service.day} service={service} />)}</div><div className="note-panel"><div className="note-icon"><MapPin /></div><div><h3>Where we meet</h3><p>{church.address}</p><a className="text-link" href={mapsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} /></a></div></div></div></section><section className="section section-soft"><div className="container small-container text-center"><Eyebrow>YOUR FIRST VISIT</Eyebrow><h2>Come just as you are.</h2><p className="body-large">You don't need to know everything or have everything figured out. Come and worship with us. We look forward to welcoming you.</p><Link to="/contact" className="btn btn-primary">Ask us a question <ArrowRight size={17} /></Link></div></section></Layout>
}

function EmptyContent({ icon, title, text }) { return <div className="empty-content"><div className="empty-icon">{icon}</div><h3>{title}</h3><p>{text}</p></div> }

// Add only recordings approved by the church media team.
const sermons = [
  {
    id: 'sermon-001',
    title: 'Sermon title',
    preacher: 'Pastor Olumuyiwa Oyenaiya',
    date: '2026-12-06',
    category: 'Sunday Service',
    scripture: 'John 3:16',
    description: 'A short description of the message.',
    type: 'audio', // or 'video'
    mediaUrl: '/sermons/sermon-001.mp3',
    thumbnail: '/sermons/sermon-001.jpg',
  },
]

function SermonsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const categories = [
    'All',
    ...new Set(sermons.map((sermon) => sermon.category).filter(Boolean))
  ]

  const filteredSermons = sermons.filter((sermon) => {
    const searchText = [
      sermon.title,
      sermon.preacher,
      sermon.scripture,
      sermon.description,
    ].join(' ').toLowerCase()

    const matchesSearch = searchText.includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || sermon.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <Layout>
      <PageIntro
        eyebrow="MESSAGES THAT ENCOURAGE"
        title="Sermons & messages"
        text="Listen again, reflect on the Word and be encouraged throughout the week."
      />

      <section className="section">
        <div className="container">

          <div className="media-feature sermon-intro">
            <div className="media-feature-icon">
              <AudioLines size={40} />
            </div>

            <div>
              <Eyebrow>THE SERMON LIBRARY</Eyebrow>
              <h2>Messages to strengthen your faith.</h2>
              <p>
                Discover biblical teachings and messages
                from our church services.
              </p>
            </div>
          </div>

          <div className="sermon-library-heading">
            <div>
              <Eyebrow>LISTEN AND GROW</Eyebrow>
              <h2>Explore messages</h2>
              <p>
                Search for teachings by title, preacher or scripture.
              </p>
            </div>

            <span className="sermon-count">
              {sermons.length} {sermons.length === 1 ? 'MESSAGE' : 'MESSAGES'}
            </span>
          </div>

          {sermons.length > 0 && (
            <div className="sermon-toolbar">
              <input
                type="search"
                placeholder="Search sermons..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search sermons"
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter sermons by category"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          )}

          {filteredSermons.length > 0 ? (
            <div className="sermon-grid">
              {filteredSermons.map((sermon) => (
                <article className="sermon-card" key={sermon.id}>

                  {sermon.thumbnail ? (
                    <img
                      src={sermon.thumbnail}
                      alt=""
                      className="sermon-thumbnail"
                      loading="lazy"
                    />
                  ) : (
                    <div className="sermon-thumbnail-placeholder">
                      {sermon.type === 'video'
                        ? <PlayCircle size={42} />
                        : <AudioLines size={42} />}
                    </div>
                  )}

                  <div className="sermon-card-body">
                    <span className="sermon-category">
                      {sermon.category}
                    </span>

                    <h3>{sermon.title}</h3>

                    <p className="sermon-preacher">
                      {sermon.preacher}
                    </p>

                    {sermon.scripture && (
                      <p className="sermon-scripture">
                        Scripture: {sermon.scripture}
                      </p>
                    )}

                    {sermon.description && (
                      <p className="sermon-description">
                        {sermon.description}
                      </p>
                    )}

                    <div className="sermon-date">
                      <CalendarDays size={15} />
                      {sermon.date}
                    </div>

                    {sermon.mediaUrl && sermon.type === 'video' && (
                      <video
                        className="sermon-player"
                        controls
                        preload="metadata"
                        playsInline
                      >
                        <source src={sermon.mediaUrl} />
                        Your browser does not support video playback.
                      </video>
                    )}

                    {sermon.mediaUrl && sermon.type === 'audio' && (
                      <audio
                        className="sermon-player"
                        controls
                        preload="metadata"
                      >
                        <source src={sermon.mediaUrl} />
                        Your browser does not support audio playback.
                      </audio>
                    )}
                  </div>

                </article>
              ))}
            </div>
          ) : (
            <EmptyContent
              icon={<Headphones size={27} />}
              title={
                sermons.length === 0
                  ? 'The sermon library is being prepared'
                  : 'No matching sermons found'
              }
              text={
                sermons.length === 0
                  ? 'Approved audio and video recordings will appear here when they are published by the church media team.'
                  : 'Try another search term or select a different category.'
              }
            />
          )}

          <div className="sermon-contact">
            <div>
              <h3>Have a question about a message?</h3>
              <p>Contact the church for more information.</p>
            </div>

            <Link to="/contact" className="btn btn-primary">
              Contact the church
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </section>
    </Layout>
  )
}

function EventsPage() {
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

function ProgrammeDetailsPage() {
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

function GalleryPage() { return <Layout><PageIntro eyebrow="MOMENTS & MEMORIES" title="Church gallery" text="A place to share moments from worship, fellowship and church programmes." /><section className="section"><div className="container"><div className="gallery-placeholder-grid"><div className="gallery-placeholder gallery-one"><Cross size={34} /><span>WORSHIP & PRAISE</span></div><div className="gallery-placeholder gallery-two"><Users size={34} /><span>FELLOWSHIP</span></div><div className="gallery-placeholder gallery-three"><Church size={34} /><span>CHURCH PROGRAMMES</span></div></div><EmptyContent icon={<ImageIcon size={27} />} title="Church photos will be added here" text="These sample panels show where approved church photographs and videos will appear." /></div></section></Layout> }
function GivingPage() { return <Layout><PageIntro eyebrow="GIVE WITH A WILLING HEART" title="Giving & support" text="An opportunity to support the work of the church through giving." /><section className="section"><div className="container"><div className="giving-intro"><div className="giving-symbol"><HandHeart size={40} /></div><div><Eyebrow>ONLINE GIVING</Eyebrow><h2>Thank you for supporting the work of the church.</h2><p>This section is designed to provide secure giving options for members and friends of the church.</p></div></div><div className="giving-grid">{['Tithes', 'Offerings', 'Donations', 'Special projects'].map((item) => <article className="giving-card" key={item}><div className="giving-card-icon"><CircleDollarSign /></div><h3>{item}</h3><p>A giving category for {item.toLowerCase()}.</p><span className="muted-label">AFTER CHURCH APPROVAL</span></article>)}</div><div className="notice-box"><LockKeyhole /><div><b>Giving is not active in this preview.</b><p>A church-approved payment account and provider must be configured before real donations can be accepted. This page does not collect payment information.</p></div></div></div></section></Layout> }


function PrayerPage() {
  const [activeTab, setActiveTab] = useState('prayer')
  const [submitted, setSubmitted] = useState(false)

  const isPrayer = activeTab === 'prayer'

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <Layout>
      <PageIntro
        eyebrow="PRAYER & TESTIMONY"
        title="Prayer Request & Testimony"
        text="Share your prayer needs or tell us what God has done in your life."
      />

      <section className="section">
        <div className="container form-layout prayer-page-layout">

          <div className="form-side">
            <div className="form-side-icon">
              <HandHeart size={30} />
            </div>

            <Eyebrow>WE ARE HERE FOR YOU</Eyebrow>

            <h2>
              {isPrayer
                ? 'You do not have to pray alone.'
                : 'Your testimony can encourage someone.'}
            </h2>

            <p>
              {isPrayer
                ? 'Whatever you are going through, you can share your prayer request with us. Our prayer team would be glad to stand with you in prayer.'
                : 'Has God done something wonderful in your life? Share your testimony and encourage others through your story.'}
            </p>

            <div className="privacy-note">
              <ShieldCheck />
              <span>
                Your submission should be handled respectfully and
                confidentially by authorised church staff.
              </span>
            </div>
          </div>

          <div className="prayer-form-wrapper">

            <div className="prayer-tabs" role="tablist" aria-label="Choose submission type">
              <button
                type="button"
                role="tab"
                aria-selected={isPrayer}
                className={`prayer-tab ${isPrayer ? 'active' : ''}`}
                onClick={() => handleTabChange('prayer')}
              >
                <HandHeart size={18} />
                Prayer Request
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={!isPrayer}
                className={`prayer-tab ${!isPrayer ? 'active' : ''}`}
                onClick={() => handleTabChange('testimony')}
              >
                <MessageCircle size={18} />
                Testimony
              </button>
            </div>

            <form className="site-form prayer-form" onSubmit={handleSubmit}>
              <span className="demo-label">
                {isPrayer ? 'PRAYER REQUEST FORM' : 'TESTIMONY FORM'}
              </span>

              <div className="prayer-form-heading">
                <h3>
                  {isPrayer ? 'Share your prayer request' : 'Share your testimony'}
                </h3>
                <p>
                  Please fill in your details below.
                </p>
              </div>

              <div className="prayer-name-fields">
                <label>
                  First Name
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Enter your first name"
                    autoComplete="given-name"
                    required
                  />
                </label>

                <label>
                  Last Name
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Enter your last name"
                    autoComplete="family-name"
                    required
                  />
                </label>
              </div>

              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                />
              </label>

              <label>
                {isPrayer ? 'Your Prayer Request' : 'Your Testimony'}

                <textarea
                  key={activeTab}
                  name={isPrayer ? 'prayerRequest' : 'testimony'}
                  rows="6"
                  placeholder={
                    isPrayer
                      ? 'Write your prayer request here...'
                      : 'Share what God has done in your life...'
                  }
                  required
                />
              </label>

              <button className="btn btn-primary" type="submit">
                {isPrayer ? 'Submit Prayer Request' : 'Submit Testimony'}
                <Send size={16} />
              </button>

              {submitted && (
                <p className="form-feedback" role="status">
                  This is a website preview. Your submission has not been
                  sent or stored. The church will need to connect a
                  submission system before this form can receive entries.
                </p>
              )}
            </form>
          </div>

        </div>
      </section>
    </Layout>
  )
}


function LivePage() {
  return (
    <Layout>
      <PageIntro
        eyebrow="WATCH WITH US"
        title="Church livestream"
        text="Join our worship services online whenever we are broadcasting."
      />

      <section className="section">
        <div className="container">
          <div className="live-preview-panel">
            <span className="live-page-status">
              <span className="live-indicator" />
              NOT BROADCASTING
            </span>

            <div className="live-player-icon">
              <PlayCircle size={48} />
            </div>

            <h2>Our livestream will appear here.</h2>

            <p>
              When the church begins broadcasting, you will be able
              to watch the service directly from this page.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  )
}

function TestimonialsPage() { return <Layout><PageIntro eyebrow="STORIES OF FAITH" title="Testimonials" text="A space for members to share encouraging stories and testimonies." /><section className="section"><div className="container"><EmptyContent icon={<MessageCircle size={27} />} title="Member stories will appear here" text="Submitted testimonials should be reviewed and approved by authorised church staff before publication." /></div></section></Layout> }

function ContactPage() {
  return <Layout><PageIntro eyebrow="WE WOULD LOVE TO HEAR FROM YOU" title="Get in touch" text="Have a question or planning to visit? Find our location and service times." /><section className="section"><div className="container contact-grid"><div className="contact-details">
    <div className="contact-card"><span className="contact-icon"><MapPin /></span><div><h3>Church location</h3><p>{church.address}</p><a href={mapsUrl} target="_blank" rel="noreferrer" className="text-link">Open in Google Maps <ArrowUpRight size={15} /></a></div></div>
    <div className="contact-card"><span className="contact-icon"><Clock3 /></span><div><h3>Weekly service times</h3>{services.map((s) => <p key={s.day}><b>{s.day}:</b> {s.time}</p>)}</div></div>
    <div className="contact-card"><span className="contact-icon"><Users /></span><div><h3>Parish pastor</h3><p>{church.pastor}</p></div></div>
    <div className="notice-box"><ShieldCheck /><div><b>Contact details</b><p>Official telephone, email and social media details can be added when supplied and approved by the church.</p></div></div>
  </div><div className="map-card"><div className="map-art"><div className="map-grid" /><span className="map-pin"><MapPin size={32} fill="currentColor" /></span><span className="map-label">REDEEM LION OF JUDAH</span></div><div className="map-card-bottom"><div><b>Visit us in Ota</b><small>Ogun State, Nigeria</small></div><a href={mapsUrl} target="_blank" rel="noreferrer" className="round-link" aria-label="Open directions"><ArrowUpRight /></a></div></div></div></section></Layout>
}

const roleExamples = [
  ['Main Administrator', 'Manage settings, staff, content and reports', 'Full access'],
  ['Media Manager', 'Manage sermons, livestream and gallery', 'Media'],
  ['Events Manager', 'Manage events and announcements', 'Events'],
  ['Content Editor', 'Manage about, services and testimonials', 'Content'],
  ['Finance Viewer', 'View giving records and approved reports', 'Finance'],
]
const dashboardSections = ['Overview', 'Content', 'Sermons', 'Events', 'Gallery', 'Staff & roles', 'Prayer requests', 'Testimonials', 'Giving records', 'Settings']

function AdminPreviewPage() {
  const [active, setActive] = useState('Overview')
  const [notice, setNotice] = useState(false)
  const icons = [<Activity />, <FileText />, <AudioLines />, <CalendarDays />, <ImageIcon />, <Users />, <HandHeart />, <MessageCircle />, <CircleDollarSign />, <Settings />]
  return <div className="admin-page"><div className="admin-preview-banner"><div className="container"><ShieldCheck size={15} /> VISUAL PREVIEW ONLY — no real accounts, data or editing are connected.</div></div>
    <div className="admin-shell"><aside className="admin-sidebar"><Brand /><div className="admin-parish-label">PARISH MANAGEMENT</div><nav className="admin-side-nav">{dashboardSections.map((name, i) => <button key={name} className={`admin-side-link ${active === name ? 'selected' : ''}`} onClick={() => setActive(name)}>{icons[i]}<span>{name}</span></button>)}</nav><div className="admin-side-bottom"><span className="admin-user-avatar">A</span><span><b>Preview Admin</b><small>Main administrator</small></span></div></aside>
      <section className="admin-main"><div className="admin-topbar"><div><span className="admin-breadcrumb">Dashboard / </span><b>{active}</b></div><div className="admin-top-actions"><span className="preview-pill">DEMO PREVIEW</span><button className="icon-button" aria-label="Notifications"><Bell size={17} /></button><span className="admin-user-avatar small-avatar">A</span></div></div>
        <div className="admin-content"><div className="admin-heading-row"><div><Eyebrow>WELCOME BACK</Eyebrow><h1>{active === 'Overview' ? 'Church overview' : active}</h1><p>Manage the church website from one central workspace.</p></div><button className="btn btn-primary btn-small" onClick={() => setNotice(true)}><Plus size={15} /> New item</button></div>
          {active === 'Overview' ? <>
            <div className="stats-grid"><Stat icon={<FileText />} label="Published content" value="18" /><Stat icon={<Clock3 />} label="Awaiting review" value="03" /><Stat icon={<Users />} label="Staff accounts" value="06" /><Stat icon={<Eye />} label="Website visits" value="1,240" /></div>
            <div className="admin-panels"><div className="admin-panel"><div className="panel-heading"><div><h3>Recent activity</h3><p>Example activity history</p></div><Activity size={17} /></div><ActivityRow icon={<UploadCloud />} title="Gallery image uploaded" detail="Media Manager · Today, 10:32 AM" /><ActivityRow icon={<FileText />} title="Sunday announcement updated" detail="Content Editor · Yesterday, 4:18 PM" /><ActivityRow icon={<AudioLines />} title="Sermon draft submitted" detail="Media Manager · Monday, 1:05 PM" /></div>
              <div className="admin-panel"><div className="panel-heading"><div><h3>Content awaiting review</h3><p>Items requiring approval</p></div><span className="count-badge">03</span></div><ReviewRow title="Sunday service photo set" type="Gallery" /><ReviewRow title="Weekly encouragement" type="Announcement" /><ReviewRow title="New sermon recording" type="Sermon" /></div></div>
            <div className="admin-panel roles-panel"><div className="panel-heading"><div><h3>Staff roles & permissions</h3><p>Sample access structure managed by the main administrator</p></div><button className="text-button" onClick={() => setActive('Staff & roles')}>Manage roles <ArrowRight size={14} /></button></div><RoleTable roles={roleExamples.slice(0, 3)} /></div>
          </> : active === 'Staff & roles' ? <div className="admin-panel"><div className="panel-heading"><div><h3>Staff roles and permissions</h3><p>The main administrator can assign access based on each person's responsibility.</p></div><button className="btn btn-primary btn-small" onClick={() => setNotice(true)}><Plus size={14} /> Add staff</button></div><RoleTable roles={roleExamples} /><div className="notice-box"><LockKeyhole /><div><b>Permissions must be enforced by the backend.</b><p>In the live application, the server must verify each staff member's permissions for every protected action.</p></div></div></div> : <div className="admin-panel admin-section-preview"><div className="empty-icon"><Settings size={27} /></div><h3>{active} management</h3><p>In the live website, authorised staff will be able to create, update, review and publish {active.toLowerCase()} here. Changes will be stored in the database and recorded in an activity log.</p><button className="btn btn-outline btn-small" onClick={() => setActive('Overview')}>Back to overview</button></div>}
          <p className="admin-disclaimer">Dashboard counts, names and activity entries are illustrative sample data only, not actual church records.</p>
        </div>
      </section></div>
    {notice && <div className="toast-message"><Check size={16} /> This control is a visual demo; live actions will be added to the approved build.<button onClick={() => setNotice(false)} aria-label="Dismiss"><X size={15} /></button></div>}
  </div>
}
function Stat({ icon, label, value }) { return <article className="stat-card"><span className="stat-icon">{icon}</span><strong>{value}</strong><span>{label}</span><small>Illustrative sample</small></article> }
function ActivityRow({ icon, title, detail }) { return <div className="activity-row"><span className="activity-icon">{icon}</span><span><b>{title}</b><small>{detail}</small></span><ChevronRight size={15} /></div> }
function ReviewRow({ title, type }) { return <div className="review-row"><span><b>{title}</b><small>{type} · Needs approval</small></span><span className="review-status">Review</span></div> }
function RoleTable({ roles }) { return <div className="role-table"><div className="role-row role-head"><span>ROLE</span><span>PERMISSIONS</span><span>ACCESS</span></div>{roles.map(([role, permissions, access]) => <div className="role-row" key={role}><b>{role}</b><span>{permissions}</span><span className="role-badge">{access}</span></div>)}</div> }

function NotFound() { return <Layout><PageIntro eyebrow="PAGE NOT FOUND" title="We couldn't find that page." text="The page you are looking for may have moved or may not exist." /><section className="section text-center"><Link to="/" className="btn btn-primary">Return home <ArrowRight size={16} /></Link></section></Layout> }

export default function App() {
  return <BrowserRouter><ScrollManager /><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/services" element={<ServicesPage />} />
    <Route path="/sermons" element={<SermonsPage />} />
    <Route path="/events" element={<EventsPage />} />
    <Route path="/gallery" element={<GalleryPage />} />
    <Route path="/giving" element={<GivingPage />} />
    <Route path="/prayer" element={<PrayerPage />} />
    <Route path="/testimonials" element={<TestimonialsPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route
  path="/events/:eventId"
  element={<ProgrammeDetailsPage />}
/>
    <Route path="/live" element={<LivePage />} />
    <Route path="/admin-preview" element={<AdminPreviewPage />} /><Route path="*" element={<NotFound />} />
  </Routes></BrowserRouter>
}
