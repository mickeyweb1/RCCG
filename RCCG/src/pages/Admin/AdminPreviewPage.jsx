
import { useState } from 'react'
import { Check, X } from 'lucide-react'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import AdminSidebar from './components/AdminSidebar.jsx'
import AdminTopbar from './components/AdminTopbar.jsx'
import Overview from './sections/Overview.jsx'
import Content from './sections/Content.jsx'
import Sermons from './sections/Sermons.jsx'
import Events from './sections/Events.jsx'
import Gallery from './sections/Gallery.jsx'
import StaffRoles from './sections/StaffRoles.jsx'
import PrayerAndTestimonials from './sections/PrayerAndTestimonials.jsx'
import GivingRecords from './sections/GivingRecords.jsx'
import Settings from './sections/Settings.jsx'
import './AdminPreviewPage.css'

export default function AdminPreviewPage() {
  const [active, setActive] = useState('Overview')
  const [notice, setNotice] = useState(false)

  const setSectionNotice = () => setNotice(true)

  const renderSection = () => {
    switch (active) {
      case 'Content':
        return <Content setNotice={setSectionNotice} />
      case 'Sermons':
        return <Sermons />
      case 'Events':
        return <Events />
      case 'Gallery':
        return <Gallery />
      case 'Staff & roles':
        return <StaffRoles setNotice={setSectionNotice} />
      case 'Prayer & testimonies':
        return <PrayerAndTestimonials />
      case 'Giving records':
        return <GivingRecords />
      case 'Settings':
        return <Settings />
      case 'Overview':
      default:
        return <Overview setActive={setActive} />
    }
  }

  return (
    <div className="admin-page">
      <div className="admin-preview-banner">
        <div className="container">
          <span>
            VISUAL PREVIEW ONLY — no real accounts, data or editing are connected.
          </span>
        </div>
      </div>

      <div className="admin-shell">
        <AdminSidebar active={active} setActive={setActive} />

        <section className="admin-main">
          <AdminTopbar active={active} />

          <div className="admin-content">
            <div className="admin-heading-row">
              <div>
                <Eyebrow>WELCOME BACK</Eyebrow>
                <h1>
                  {active === 'Overview' ? 'Church overview' : active}
                </h1>
                <p>
                  {active === 'Prayer & testimonies'
                    ? 'Review private prayer requests and testimonies in separate sections.'
                    : 'Manage the church website from one central workspace.'}
                </p>
              </div>
            </div>

            {renderSection()}

            <p className="admin-disclaimer">
              Dashboard counts, names and activity entries are illustrative
              sample data only, not actual church records.
            </p>
          </div>
        </section>
      </div>

      {notice && (
        <div className="toast-message" role="status">
          <Check size={16} />
          This control is a visual demo; live actions will be added to the approved build.
          <button onClick={() => setNotice(false)} aria-label="Dismiss">
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  )
}
