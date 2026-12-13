
import {
  Activity,
  AudioLines,
  CalendarDays,
  FileText,
  HandHeart,
  Image as ImageIcon,
  Settings,
  Users,
  CircleDollarSign,
} from 'lucide-react'

import Brand from '../../../components/common/Brand.jsx'
import { dashboardSections } from '../../../data/adminPreview.js'

const sectionIcons = {
  Overview: Activity,
  Content: FileText,
  Sermons: AudioLines,
  Events: CalendarDays,
  Gallery: ImageIcon,
  'Staff & roles': Users,
  'Prayer & testimonies': HandHeart,
  'Giving records': CircleDollarSign,
  Settings,
}

export default function AdminSidebar({ active, setActive }) {
  return (
    <aside className="admin-sidebar">
      <Brand />

      <div className="admin-parish-label">
        PARISH MANAGEMENT
      </div>

      <nav className="admin-side-nav" aria-label="Admin sections">
        {dashboardSections.map((name) => {
          const Icon = sectionIcons[name] || Activity

          return (
            <button
              key={name}
              type="button"
              className={`admin-side-link ${active === name ? 'selected' : ''}`}
              aria-pressed={active === name}
              onClick={() => setActive(name)}
            >
              <Icon size={18} />
              <span>{name}</span>
            </button>
          )
        })}
      </nav>

      <div className="admin-side-bottom">
        <span className="admin-user-avatar">A</span>

        <span>
          <b>Preview Admin</b>
          <small>Main administrator</small>
        </span>
      </div>
    </aside>
  )
}
