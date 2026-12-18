import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { FaChevronLeft, FaChevronRight, FaTimes, FaExternalLinkAlt } from 'react-icons/fa'
import './CertPeek.css'

// Full-size viewer for one or more certificate scans
export const CertLightbox = ({ title, scans, startIndex, onClose }) => {
  const [index, setIndex] = useState(startIndex)
  const scan = scans[index]
  const many = scans.length > 1

  const step = useCallback(
    (dir) => setIndex((i) => (i + dir + scans.length) % scans.length),
    [scans.length]
  )

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (many && e.key === 'ArrowRight') step(1)
      if (many && e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [many, onClose, step])

  return createPortal(
    <div className="cert-lightbox" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="cert-lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <button className="cert-lightbox-close" onClick={onClose} aria-label="Close" autoFocus>
          <FaTimes />
        </button>
        <img src={scan.src} alt={`${title}${scan.label ? ` (${scan.label})` : ''} certificate`} />
        <div className="cert-lightbox-bar">
          {many && (
            <button onClick={() => step(-1)} aria-label="Previous certificate"><FaChevronLeft /></button>
          )}
          <span className="cert-lightbox-caption">
            {title}
            {scan.label && <em> · {scan.label}</em>}
          </span>
          {many && (
            <button onClick={() => step(1)} aria-label="Next certificate"><FaChevronRight /></button>
          )}
          {scan.link && (
            <a href={scan.link.href} target="_blank" rel="noopener noreferrer" className="cert-lightbox-link">
              {scan.link.label} <FaExternalLinkAlt />
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}

// Wraps a card so the certificate scan(s) peek out from behind it on hover.
// scans: [{ src, thumb, label?, link?: { href, label } }]
// children: (open) => card, where open(i) shows scan i full size
const CertPeek = ({ title, scans, children, className = '' }) => {
  const [openAt, setOpenAt] = useState(null)
  const close = useCallback(() => setOpenAt(null), [])

  if (!scans || scans.length === 0) return children(() => {})

  return (
    <div className={`cert-peek ${className}`}>
      <div className="cert-peek-papers" aria-hidden="true">
        {scans.slice(0, 2).map((scan, i) => (
          <img
            key={scan.thumb}
            src={scan.thumb}
            alt=""
            loading="lazy"
            className={`cert-peek-paper paper-${i}`}
            onClick={() => setOpenAt(i)}
          />
        ))}
      </div>
      <div className="cert-peek-card">{children(setOpenAt)}</div>
      {openAt !== null && (
        <CertLightbox title={title} scans={scans} startIndex={openAt} onClose={close} />
      )}
    </div>
  )
}

export default CertPeek
