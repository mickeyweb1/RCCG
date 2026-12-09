import { ChevronRight } from 'lucide-react'
export default function ActivityRow({ icon, title, detail }) { return <div className="activity-row"><span className="activity-icon">{icon}</span><span><b>{title}</b><small>{detail}</small></span><ChevronRight size={15} /></div> }
