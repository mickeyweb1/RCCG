import { useEffect, useRef, useState } from 'react'

export default function NavDropdown({ label, children }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false)
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <div ref={ref} className={`nav-dropdown ${open ? 'is-open' : ''}`}>
      <button type="button" className="nav-link nav-dropdown-trigger" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((value) => !value)}>
        {label}<span className="dropdown-caret" aria-hidden="true">⌄</span>
      </button>
      <div className="nav-dropdown-menu" onClick={() => setOpen(false)}>{children}</div>
    </div>
  )
}
