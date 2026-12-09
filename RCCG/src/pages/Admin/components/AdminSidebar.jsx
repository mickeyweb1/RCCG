import { Activity, AudioLines, CalendarDays, FileText, HandHeart, Image as ImageIcon, Settings, Users, CircleDollarSign, MessageCircle } from 'lucide-react'
import Brand from '../../../components/common/Brand.jsx'
import { dashboardSections } from '../../../data/adminPreview.js'
const icons = [
  <Activity key="activity" />,
  <FileText key="content" />,
  <AudioLines key="sermons" />,
  <CalendarDays key="events" />,
  <ImageIcon key="gallery" />,
  <Users key="roles" />,
  <HandHeart key="prayer" />,
  <MessageCircle key="testimonials" />,
  <CircleDollarSign key="giving" />,
  <Settings key="settings" />,
]
export default function AdminSidebar({ active, setActive }) { return <aside className="admin-sidebar"><Brand /><div className="admin-parish-label">PARISH MANAGEMENT</div><nav className="admin-side-nav">{dashboardSections.map((name, index) => <button key={name} type="button" className={'admin-side-link ' + (active === name ? 'selected' : '')} onClick={() => setActive(name)}>{icons[index]}<span>{name}</span></button>)}</nav><div className="admin-side-bottom"><span className="admin-user-avatar">A</span><span><b>Preview Admin</b><small>Main administrator</small></span></div></aside> }
