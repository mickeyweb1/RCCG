import { useState } from 'react'
import { Check, Plus, X } from 'lucide-react'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import AdminSidebar from './components/AdminSidebar.jsx'
import AdminTopbar from './components/AdminTopbar.jsx'
import Overview from './sections/Overview.jsx'
import Content from './sections/Content.jsx'
import Sermons from './sections/Sermons.jsx'
import Events from './sections/Events.jsx'
import Gallery from './sections/Gallery.jsx'
import StaffRoles from './sections/StaffRoles.jsx'
import PrayerRequests from './sections/PrayerRequests.jsx'
import Testimonials from './sections/Testimonials.jsx'
import GivingRecords from './sections/GivingRecords.jsx'
import Settings from './sections/Settings.jsx'
import './AdminPreviewPage.css'

export default function AdminPreviewPage() {
  const [active, setActive] = useState('Overview')
  const [notice, setNotice] = useState(false)
  const setSectionNotice = () => setNotice(true)
  let section = null
  if (active === 'Overview') section = <Overview setActive={setActive} />
  else if (active === 'Content') section = <Content setNotice={setSectionNotice} />
  else if (active === 'Sermons') section = <Sermons />
  else if (active === 'Events') section = <Events />
  else if (active === 'Gallery') section = <Gallery />
  else if (active === 'Staff & roles') section = <StaffRoles setNotice={setSectionNotice} />
  else if (active === 'Prayer requests') section = <PrayerRequests />
  else if (active === 'Testimonials') section = <Testimonials />
  else if (active === 'Giving records') section = <GivingRecords />
  else if (active === 'Settings') section = <Settings />
  return <div className="admin-page"><div className="admin-preview-banner"><div className="container"><span>VISUAL PREVIEW ONLY — no real accounts, data or editing are connected.</span></div></div><div className="admin-shell"><AdminSidebar active={active} setActive={setActive} /><section className="admin-main"><AdminTopbar active={active} /><div className="admin-content"><div className="admin-heading-row"><div><Eyebrow>WELCOME BACK</Eyebrow><h1>{active === 'Overview' ? 'Church overview' : active}</h1><p>Manage the church website from one central workspace.</p></div><button className="btn btn-primary btn-small" onClick={setSectionNotice}><Plus size={15} /> New item</button></div>{section}<p className="admin-disclaimer">Dashboard counts, names and activity entries are illustrative sample data only, not actual church records.</p></div></section></div>{notice && <div className="toast-message"><Check size={16} /> This control is a visual demo; live actions will be added to the approved build.<button onClick={() => setNotice(false)} aria-label="Dismiss"><X size={15} /></button></div>}</div>
}
