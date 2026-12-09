import { Link } from 'react-router-dom'
import churchLogo from '../../assets/logo.jpg'

export default function Brand({ light = false }) {
  return (
    <Link to="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Redeem Lion of Judah home">
      <span className="brand-mark">
        <img src={churchLogo} alt="" className="brand-logo" />
      </span>
      <span className="brand-copy">
        <strong>REDEEM LION OF JUDAH</strong>
        <small>RCCG PARISH · OTA, OGUN STATE</small>
      </span>
    </Link>
  )
}
