import { ArrowUpRight, Clock3, MapPin, ShieldCheck, Users } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import { church, mapsUrl } from '../../data/church.js'
import { services } from '../../data/services.js'
import './ContactPage.css'

export default function ContactPage() {
  const embedMapUrl = `https://www.google.com/maps?q=${encodeURIComponent(church.address)}&output=embed`

  return <Layout><PageIntro eyebrow="WE WOULD LOVE TO HEAR FROM YOU" title="Get in touch" text="Have a question or planning to visit? Find our location and service times." /><section className="section"><div className="container contact-grid"><div className="contact-details">
    <div className="contact-card"><span className="contact-icon"><MapPin /></span><div><h3>Church location</h3><p>{church.address}</p><a href={mapsUrl} target="_blank" rel="noreferrer" className="text-link">Open in Google Maps <ArrowUpRight size={15} /></a></div></div>
    <div className="contact-card"><span className="contact-icon"><Clock3 /></span><div><h3>Weekly service times</h3>{services.map((s) => <p key={s.day}><b>{s.day}:</b> {s.time}</p>)}</div></div>
    <div className="contact-card"><span className="contact-icon"><Users /></span><div><h3>Parish pastor</h3><p>{church.pastor}</p></div></div>
    <div className="notice-box"><ShieldCheck /><div><b>Contact details</b><p>Official telephone, email and social media details can be added when supplied and approved by the church.</p></div></div>
  </div><div className="map-card"><div className="map-embed"><iframe title="Map showing the church location" src={embedMapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div><div className="map-card-bottom"><div><b>Visit us in Ota</b><small>Ogun State, Nigeria</small></div><a href={mapsUrl} target="_blank" rel="noreferrer" className="round-link" aria-label="Open directions"><ArrowUpRight /></a></div></div></div></section></Layout>
}
