import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Church, Cross, Image as ImageIcon, Maximize2, Users, X } from 'lucide-react'
import Layout from '../../components/layout/Layout.jsx'
import PageIntro from '../../components/common/PageIntro.jsx'
import EmptyContent from '../../components/common/EmptyContent.jsx'
import { galleryItems } from '../../data/church.js'
import './GalleryPage.css'

export default function GalleryPage() {
  const [category, setCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState(null)

  const categories = [
    'All',
    ...new Set(galleryItems.map((item) => item.category).filter(Boolean)),
  ]

  const items =
    category === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === category)

  const openItem = activeIndex !== null ? items[activeIndex] : null

  // Lightbox: arrow keys to browse, Escape to close, page scroll locked while open.
  useEffect(() => {
    if (activeIndex === null) return undefined

    const onKey = (event) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') setActiveIndex((index) => (index + 1) % items.length)
      if (event.key === 'ArrowLeft') setActiveIndex((index) => (index - 1 + items.length) % items.length)
    }
    const previousOverflow = document.body.style.overflow

    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [activeIndex, items.length])

  const changeCategory = (value) => {
    setCategory(value)
    setActiveIndex(null)
  }

  return (
    <Layout>
      <PageIntro
        eyebrow="MOMENTS & MEMORIES"
        title="Church gallery"
        text="A place to share moments from worship, fellowship and church programmes."
      />

      <section className="section">
        <div className="container">
          {galleryItems.length > 0 ? (
            <>
              {categories.length > 2 && (
                <div className="gl-filters" role="group" aria-label="Filter photos">
                  {categories.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`gl-filter ${category === item ? 'is-active' : ''}`}
                      aria-pressed={category === item}
                      onClick={() => changeCategory(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}

              <div className="gl-grid">
                {items.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    className="gl-tile"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View photo: ${item.alt}`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.closest('.gl-tile').style.display = 'none'
                      }}
                    />

                    <span className="gl-tile-overlay">
                      <Maximize2 size={18} />
                      {item.caption && <em>{item.caption}</em>}
                    </span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="gallery-placeholder-grid">
                <div className="gallery-placeholder gallery-one"><Cross size={34} /><span>WORSHIP & PRAISE</span></div>
                <div className="gallery-placeholder gallery-two"><Users size={34} /><span>FELLOWSHIP</span></div>
                <div className="gallery-placeholder gallery-three"><Church size={34} /><span>CHURCH PROGRAMMES</span></div>
              </div>

              <EmptyContent
                icon={<ImageIcon size={27} />}
                title="Church photos will be added here"
                text="These sample panels show where approved church photographs and videos will appear."
              />
            </>
          )}
        </div>
      </section>

      {openItem && (
        <div
          className="gl-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="gl-close"
            aria-label="Close photo viewer"
            onClick={() => setActiveIndex(null)}
          >
            <X size={22} />
          </button>

          {items.length > 1 && (
            <button
              type="button"
              className="gl-nav gl-prev"
              aria-label="Previous photo"
              onClick={(event) => {
                event.stopPropagation()
                setActiveIndex((activeIndex - 1 + items.length) % items.length)
              }}
            >
              <ChevronLeft size={26} />
            </button>
          )}

          <figure className="gl-figure" onClick={(event) => event.stopPropagation()}>
            <img src={openItem.src} alt={openItem.alt} />

            <figcaption>
              <span>{openItem.caption || openItem.alt}</span>
              <small>{activeIndex + 1} / {items.length}</small>
            </figcaption>
          </figure>

          {items.length > 1 && (
            <button
              type="button"
              className="gl-nav gl-next"
              aria-label="Next photo"
              onClick={(event) => {
                event.stopPropagation()
                setActiveIndex((activeIndex + 1) % items.length)
              }}
            >
              <ChevronRight size={26} />
            </button>
          )}
        </div>
      )}
    </Layout>
  )
}
