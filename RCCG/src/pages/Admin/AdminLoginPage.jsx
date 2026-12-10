
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LockKeyhole, ShieldCheck, ArrowRight } from 'lucide-react'
import Brand from '../../components/common/Brand.jsx'
import './AdminLoginPage.css'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!email.trim() || !password.trim()) return

    setSubmitted(true)
  }

  return (
    <main className="admin-login-page">
      <header className="admin-login-header">
        <div className="container">
          <Brand />
          <Link to="/" className="admin-login-back">
            Back to website
          </Link>
        </div>
      </header>

      <section className="admin-login-section">
        <div className="admin-login-card">
          <div className="admin-login-icon">
            <LockKeyhole size={25} />
          </div>

          <span className="admin-login-eyebrow">
            ADMINISTRATION
          </span>

          <h1>Welcome back</h1>

          <p className="admin-login-description">
            Sign in to access the church website management dashboard.
          </p>

          <div className="admin-login-demo-notice">
            <ShieldCheck size={18} />
            <span>
              Demo login only. No real account authentication is connected.
            </span>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="admin-email">Email address</label>
            <input
              id="admin-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setSubmitted(false)
              }}
              required
            />

            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                setSubmitted(false)
              }}
              required
            />

            <button type="submit" className="admin-login-submit">
              Continue
              <ArrowRight size={17} />
            </button>
          </form>

          {submitted && (
            <div className="admin-login-feedback">
              Demo form submitted. This does not verify your identity.
              You can open the dashboard preview below.
            </div>
          )}

          <Link
            to="/admin-preview"
            className="admin-login-preview-link"
          >
            Open dashboard preview
          </Link>

          <p className="admin-login-footer">
            Redeem Lion of Judah Parish
          </p>
        </div>
      </section>
    </main>
  )
}
