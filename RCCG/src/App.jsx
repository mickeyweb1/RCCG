import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import './home-premium.css'
import './programmes.css'
import './pages-premium.css'
import HomePage from './pages/Home/HomePage.jsx'
import AboutPage from './pages/About/AboutPage.jsx'
import ServicesPage from './pages/Services/ServicesPage.jsx'
import SermonsPage from './pages/Sermons/SermonsPage.jsx'
import EventsPage from './pages/Events/EventsPage.jsx'
import ProgrammeDetailsPage from './pages/Events/ProgrammeDetailsPage.jsx'
import GalleryPage from './pages/Gallery/GalleryPage.jsx'
import GivingPage from './pages/Giving/GivingPage.jsx'
import PrayerPage from './pages/Prayer/PrayerPage.jsx'
import TestimonialsPage from './pages/Testimonials/TestimonialsPage.jsx'
import ContactPage from './pages/Contact/ContactPage.jsx'
import LivePage from './pages/Live/LivePage.jsx'
import AdminPreviewPage from './pages/Admin/AdminPreviewPage.jsx'
import NotFound from './components/common/NotFound.jsx'
import AdminLoginPage from './pages/Admin/AdminLoginPage.jsx'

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

export default function App() {
  return <BrowserRouter><ScrollManager /><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/services" element={<ServicesPage />} />
    <Route path="/sermons" element={<SermonsPage />} />
    <Route path="/events" element={<EventsPage />} />
    <Route path="/events/:eventId" element={<ProgrammeDetailsPage />} />
    <Route path="/gallery" element={<GalleryPage />} />
    <Route path="/giving" element={<GivingPage />} />
    <Route path="/admin-login" element={<AdminLoginPage />} />
    <Route path="/prayer" element={<PrayerPage />} />
    <Route path="/testimonials" element={<TestimonialsPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/live" element={<LivePage />} />
    <Route path="/admin-preview" element={<AdminPreviewPage />} />
    <Route path="*" element={<NotFound />} />
  </Routes></BrowserRouter>
}
