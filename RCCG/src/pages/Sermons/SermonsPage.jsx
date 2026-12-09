import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, AudioLines, CalendarDays, Headphones, PlayCircle } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import Eyebrow from '../../components/common/Eyebrow.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import EmptyContent from '../../components/common/EmptyContent.jsx'
import { sermons } from '../../data/services.js'
import './SermonsPage.css'

export default function SermonsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const categories = [
    'All',
    ...new Set(sermons.map((sermon) => sermon.category).filter(Boolean))
  ]

  const filteredSermons = sermons.filter((sermon) => {
    const searchText = [
      sermon.title,
      sermon.preacher,
      sermon.scripture,
      sermon.description,
    ].join(' ').toLowerCase()

    const matchesSearch = searchText.includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || sermon.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <Layout>
      <PageIntro
        eyebrow="MESSAGES THAT ENCOURAGE"
        title="Sermons & messages"
        text="Listen again, reflect on the Word and be encouraged throughout the week."
      />

      <section className="section">
        <div className="container">

          <div className="media-feature sermon-intro">
            <div className="media-feature-icon">
              <AudioLines size={40} />
            </div>

            <div>
              <Eyebrow>THE SERMON LIBRARY</Eyebrow>
              <h2>Messages to strengthen your faith.</h2>
              <p>
                Discover biblical teachings and messages
                from our church services.
              </p>
            </div>
          </div>

          <div className="sermon-library-heading">
            <div>
              <Eyebrow>LISTEN AND GROW</Eyebrow>
              <h2>Explore messages</h2>
              <p>
                Search for teachings by title, preacher or scripture.
              </p>
            </div>

            <span className="sermon-count">
              {sermons.length} {sermons.length === 1 ? 'MESSAGE' : 'MESSAGES'}
            </span>
          </div>

          {sermons.length > 0 && (
            <div className="sermon-toolbar">
              <input
                type="search"
                placeholder="Search sermons..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search sermons"
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter sermons by category"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          )}

          {filteredSermons.length > 0 ? (
            <div className="sermon-grid">
              {filteredSermons.map((sermon) => (
                <article className="sermon-card" key={sermon.id}>

                  {sermon.thumbnail ? (
                    <img
                      src={sermon.thumbnail}
                      alt=""
                      className="sermon-thumbnail"
                      loading="lazy"
                    />
                  ) : (
                    <div className="sermon-thumbnail-placeholder">
                      {sermon.type === 'video'
                        ? <PlayCircle size={42} />
                        : <AudioLines size={42} />}
                    </div>
                  )}

                  <div className="sermon-card-body">
                    <span className="sermon-category">
                      {sermon.category}
                    </span>

                    <h3>{sermon.title}</h3>

                    <p className="sermon-preacher">
                      {sermon.preacher}
                    </p>

                    {sermon.scripture && (
                      <p className="sermon-scripture">
                        Scripture: {sermon.scripture}
                      </p>
                    )}

                    {sermon.description && (
                      <p className="sermon-description">
                        {sermon.description}
                      </p>
                    )}

                    <div className="sermon-date">
                      <CalendarDays size={15} />
                      {sermon.date}
                    </div>

                    {sermon.mediaUrl && sermon.type === 'video' && (
                      <video
                        className="sermon-player"
                        controls
                        preload="metadata"
                        playsInline
                      >
                        <source src={sermon.mediaUrl} />
                        Your browser does not support video playback.
                      </video>
                    )}

                    {sermon.mediaUrl && sermon.type === 'audio' && (
                      <audio
                        className="sermon-player"
                        controls
                        preload="metadata"
                      >
                        <source src={sermon.mediaUrl} />
                        Your browser does not support audio playback.
                      </audio>
                    )}
                  </div>

                </article>
              ))}
            </div>
          ) : (
            <EmptyContent
              icon={<Headphones size={27} />}
              title={
                sermons.length === 0
                  ? 'The sermon library is being prepared'
                  : 'No matching sermons found'
              }
              text={
                sermons.length === 0
                  ? 'Approved audio and video recordings will appear here when they are published by the church media team.'
                  : 'Try another search term or select a different category.'
              }
            />
          )}

          <div className="sermon-contact">
            <div>
              <h3>Have a question about a message?</h3>
              <p>Contact the church for more information.</p>
            </div>

            <Link to="/contact" className="btn btn-primary">
              Contact the church
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </section>
    </Layout>
  )
}
