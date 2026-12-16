import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { travels, TIMELINE_CITY_COUNT, STATES_VISITED } from '../../data/travels'
import './TravelJournal.css'

const byRank = (a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity)

const Postcard = ({ place, index }) => {
  const [shot, setShot] = useState(0)
  const photos = place.photos || []
  const hasPhotos = photos.length > 0

  return (
    <article className="postcard" style={{ '--n': index }}>
      <div className="postcard-photo">
        {hasPhotos ? (
          <button
            type="button"
            className="postcard-photo-btn"
            onClick={() => setShot((s) => (s + 1) % photos.length)}
            aria-label={photos.length > 1 ? `Next photo of ${place.city}` : `Photo of ${place.city}`}
          >
            <img src={photos[shot]} alt={`Ayo in ${place.city}`} loading="lazy" />
            {photos.length > 1 && (
              <span className="postcard-count">
                {shot + 1}/{photos.length} · tap for more
              </span>
            )}
          </button>
        ) : (
          <div className="postcard-placeholder" aria-hidden="true">
            <span>{place.emoji}</span>
            <small>photos coming soon</small>
          </div>
        )}
        {place.rank && (
          <span className={`postcard-rank ${place.rank === 1 ? 'top' : ''}`}>
            {place.rank === 1 ? '👑 #1 fave' : `#${place.rank}`}
          </span>
        )}
      </div>
      <div className="postcard-body">
        <div className="postcard-stamp" aria-hidden="true">
          {place.stamp}
        </div>
        <h4>
          {place.city} <span aria-hidden="true">{place.emoji}</span>
        </h4>
        <p className="postcard-where">
          {place.state} · {place.when}
        </p>
        {place.also?.length > 0 && (
          <ul className="postcard-also" aria-label="Also visited on this trip">
            {place.also.map((town) => (
              <li key={town}>{town}</li>
            ))}
          </ul>
        )}
        {place.note && <p className="postcard-note">“{place.note}”</p>}
        {typeof place.tiramisu === 'number' && (
          <p className="postcard-tira" aria-label={`Tiramisu rating ${place.tiramisu} out of 5`}>
            {'🍰'.repeat(place.tiramisu)}
            <span className="dim">{'🍰'.repeat(5 - place.tiramisu)}</span>
          </p>
        )}
      </div>
    </article>
  )
}

const NextStop = ({ index }) => (
  <article className="postcard postcard-next" style={{ '--n': index }}>
    <span aria-hidden="true">🧳</span>
    <p>next stop?</p>
    <small>send me somewhere with good tiramisu</small>
  </article>
)

const TravelJournal = ({ onClose }) => {
  const [sort, setSort] = useState('rank')
  const closeRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  const topFive = travels.filter((t) => t.rank).sort(byRank)
  const rest = travels.filter((t) => !t.rank)

  return createPortal(
    <div className="journal-backdrop" onClick={onClose}>
      <div
        className="journal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="journal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="journal-head">
          <div>
            <p className="journal-kicker">part of The Wanderer constellation 🥾 · US edition 🇺🇸</p>
            <h3 id="journal-title">✈️ my travel journal</h3>
            <p className="journal-sub">
              {travels.length} stops · {STATES_VISITED.length} states + D.C. · {TIMELINE_CITY_COUNT} cities on my map
            </p>
          </div>
          <button ref={closeRef} type="button" className="journal-close" onClick={onClose} aria-label="Close travel journal">
            ✕
          </button>
        </header>

        <div className="journal-sort" role="group" aria-label="Sort cities">
          <button type="button" className={sort === 'rank' ? 'on' : ''} onClick={() => setSort('rank')}>
            🏆 top 5 first
          </button>
          <button type="button" className={sort === 'trip' ? 'on' : ''} onClick={() => setSort('trip')}>
            🗓️ most recent
          </button>
        </div>

        {sort === 'rank' ? (
          <>
            <h4 className="journal-group">🏆 my top 5</h4>
            <div className="journal-grid">
              {topFive.map((place, i) => (
                <Postcard key={place.city} place={place} index={i} />
              ))}
            </div>
            <h4 className="journal-group">✨ everywhere else (no ranking, they&apos;re all cute)</h4>
            <div className="journal-grid">
              {rest.map((place, i) => (
                <Postcard key={place.city} place={place} index={i} />
              ))}
              <NextStop index={rest.length} />
            </div>
          </>
        ) : (
          <div className="journal-grid">
            {travels.map((place, i) => (
              <Postcard key={place.city} place={place} index={i} />
            ))}
            <NextStop index={travels.length} />
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}

export default TravelJournal
