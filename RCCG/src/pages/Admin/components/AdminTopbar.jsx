
export default function AdminTopbar({ active }) {
  return (
    <div className="admin-topbar">
      <div>
        <span className="admin-breadcrumb">Dashboard / </span>
        <b>{active}</b>
      </div>

      <div className="admin-top-actions">
        <span className="preview-pill">DEMO PREVIEW</span>
        <span
          className="admin-user-avatar small-avatar"
          aria-label="Preview administrator"
        >
          A
        </span>
      </div>
    </div>
  )
}
