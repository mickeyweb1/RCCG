import { CircleDollarSign, HandHeart, Landmark, LockKeyhole, Quote } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import CopyButton from '../../components/common/CopyButton.jsx'
import { givingAccounts } from '../../data/church.js'
import './GivingPage.css'

export default function GivingPage() {
  return (
    <Layout>
      <PageIntro
        eyebrow="GIVE WITH A WILLING HEART"
        title="Giving & support"
        text="An opportunity to support the work of the church through giving."
      />

      <section className="section">
        <div className="container">
          <div className="giving-intro">
            <div className="giving-symbol"><HandHeart size={40} /></div>

            <div>
              <Eyebrow>ONLINE GIVING</Eyebrow>
              <h2>Thank you for supporting the work of the church.</h2>
              <p>
                This section is designed to provide secure giving options
                for members and friends of the church.
              </p>
            </div>
          </div>

          <figure className="give-verse">
            <Quote size={26} />
            <blockquote>
              Every man according as he purposeth in his heart, so let him give;
              not grudgingly, or of necessity: for God loveth a cheerful giver.
            </blockquote>
            <figcaption>2 CORINTHIANS 9:7</figcaption>
          </figure>

          <div className="giving-grid">
            {['Tithes', 'Offerings', 'Donations', 'Special projects'].map((item) => (
              <article className="giving-card" key={item}>
                <div className="giving-card-icon"><CircleDollarSign /></div>
                <h3>{item}</h3>
                <p>A giving category for {item.toLowerCase()}.</p>
                <span className="muted-label">AFTER CHURCH APPROVAL</span>
              </article>
            ))}
          </div>

          {givingAccounts.length > 0 ? (
            <div className="give-accounts">
              <div className="give-accounts-heading">
                <Eyebrow>BANK TRANSFER</Eyebrow>
                <h2>Give by bank transfer</h2>
                <p>Use the church account below. Please confirm the details with the church office before sending any gift.</p>
              </div>

              <div className="account-grid">
                {givingAccounts.map((account) => (
                  <article className="account-card" key={account.id}>
                    <div className="account-head">
                      <span className="giving-card-icon"><Landmark /></span>

                      <div>
                        <span className="muted-label">{account.purpose}</span>
                        <h3>{account.bank}</h3>
                      </div>
                    </div>

                    <div className="account-row">
                      <span>Account name</span>
                      <strong>{account.accountName}</strong>
                    </div>

                    <div className="account-row">
                      <span>Account number</span>
                      <strong className="account-number">{account.accountNumber}</strong>
                      <CopyButton value={account.accountNumber} label="Copy number" />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="notice-box">
              <LockKeyhole />

              <div>
                <b>Giving is not active in this preview.</b>
                <p>
                  A church-approved payment account and provider must be configured
                  before real donations can be accepted. This page does not collect
                  payment information.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}
