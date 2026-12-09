import { LockKeyhole, Plus } from 'lucide-react'
import RoleTable from '../components/RoleTable.jsx'
import { roleExamples } from '../../../data/adminPreview.js'
export default function StaffRoles({ setNotice }) { return <div className="admin-panel"><div className="panel-heading"><div><h3>Staff roles and permissions</h3><p>Sample access structure for authorised church staff.</p></div><button className="btn btn-primary btn-small" onClick={() => setNotice(true)}><Plus size={14} /> Add staff</button></div><RoleTable roles={roleExamples} /><div className="notice-box"><LockKeyhole /><div><b>Permissions must be enforced by the backend.</b><p>In the live application, the server must verify each staff member's permissions for every protected action.</p></div></div></div> }
