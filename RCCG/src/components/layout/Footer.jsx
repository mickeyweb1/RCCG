import { Link } from 'react-router-dom'
import { Clock3, MapPin } from 'lucide-react'
import Brand from '../common/Brand.jsx'
import { church } from '../../data/church.js'
import './Footer.css'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return <footer className="site-footer"><div className="container footer-main">
    <div><Brand light /><p className="footer-about-text">A church community committed to worship, the Word of God, prayer and fellowship.</p></div>
    <div><h3>Explore</h3><div className="footer-links"><Link to="/about">About the church</Link><Link to="/sermons">Sermons</Link><Link to="/events">Events</Link><Link to="/gallery">Gallery</Link></div></div>
    <div><h3>Connect</h3><div className="footer-links"><Link to="/prayer">Prayer requests</Link><Link to="/giving">Online giving</Link><Link to="/contact">Contact us</Link></div></div>
    <div><h3>Visit us</h3><p className="footer-address"><MapPin size={15} />{church.address}</p><p className="footer-address"><Clock3 size={15} />Sunday worship · 9:00 AM</p></div>
  </div><div className="footer-bottom"><div className="container"><span>© {currentYear} {church.name}</span><span>Website concept preview · MicklyWeb</span></div></div></footer>
}
