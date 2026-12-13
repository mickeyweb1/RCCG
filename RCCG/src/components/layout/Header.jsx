import { useEffect, useRef, useState } from 'react'
import { Clock3, MapPin, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import Brand from '../common/Brand.jsx'
import NavDropdown from './NavDropdown.jsx'
import { mapsUrl } from '../../data/church.js'
import './Header.css'

export default function Header() {

  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined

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
            
            <NavLink
  to="/admin-login"
  onClick={closeMenu}
  className={navClass('nav-admin')}
>
  Admin
</NavLink>
          </nav>
        </div>
      </header>
    </>
  )
}
