import { useEffect, useRef, useState } from 'react'
import { FaCertificate, FaMicrochip, FaRocket, FaUniversity, FaLinkedin, FaChevronDown } from 'react-icons/fa'
import CertPeek, { CertLightbox } from '../CertPeek/CertPeek'
import './Certifications.css'

const CERT_DIR = '/certificates'

// Shown as peek cards
const featured = [
  {
    title: 'NVIDIA 101: Deep Learning',
    issuer: 'RTC',
    date: 'Dec 2026',
    detail: 'Final grade: 98%',
    icon: <FaMicrochip />,
    verify: 'https://honen.com/verify/SF-2026-F822DFF82421C9AF95BB969517EF0113',
    scans: [
      {
        src: `${CERT_DIR}/nvidia-101-deep-learning.webp`,
        thumb: `${CERT_DIR}/nvidia-101-deep-learning-thumb.webp`,
        link: { href: `${CERT_DIR}/nvidia-101-deep-learning.pdf`, label: 'Open PDF' }
      }
    ]
  },
  {
    title: 'Machine Learning Foundations',
    issuer: 'Cornell University',
    date: 'Jul 2026',
    detail: 'eCornell × Break Through Tech',
    icon: <FaUniversity />,
    scans: [
      {
        src: `${CERT_DIR}/ecornell-ml-foundations.webp`,
        thumb: `${CERT_DIR}/ecornell-ml-foundations-thumb.webp`
      }
    ]
  },
  {
    title: 'Futureforce Tech Launchpad',
    issuer: 'Salesforce × CodePath',
    date: 'Aug 2025',
    detail: 'Certificate of Completion',
    icon: <FaRocket />,
    scans: [
      {
        src: `${CERT_DIR}/futureforce-tech-launchpad.webp`,
        thumb: `${CERT_DIR}/futureforce-tech-launchpad-thumb.webp`
      }
    ]
  }
]

// Everything else, grouped by issuer, newest group first.
// Items: [title, issuer, date, scan?] where scan is a file name in /certificates (no extension)
const collection = [
  {
    issuer: 'Recent',
    items: [
      ['iSTEME Presenter', 'iSTEME Conference', 'Dec 2025', 'isteme-presenter'],
      ['AfroTech 2025 Prompt Engineering', 'internXL', 'Nov 2025', 'internxl-prompt-engineering'],
      ['Intro to Technical Interview Prep', 'CodePath', 'Aug 2024', 'codepath-interview-prep']
    ]
  },
  {
    issuer: 'Cisco',
    items: [
      ['CCSK v4.1 Foundation Training', 'Cisco Networking Academy', 'Aug 2023'],
      ['Endpoint Security', null, 'Aug 2023', 'cisco-endpoint-security'],
      ['Network Defense', null, 'Aug 2023'],
      ['Cyber Threat Management', null, 'Jul 2023'],
      ['Cybersecurity Essentials', null, 'Jun 2023'],
      ['Introduction to Cybersecurity', null, 'May 2023']
    ]
  },
  {
    issuer: 'Apple',
    items: [
      ['Apple Certified Teacher: Swift Playgrounds', null, 'Sep 2023', 'apple-teacher-swift-playgrounds'],
      ['Apple Certified Teacher: Mac', null, 'Sep 2023', 'apple-teacher']
    ]
  },
  {
    issuer: 'Python & data',
    items: [
      ['Python', 'CODELIBER', 'Jan 2023'],
      ['Python for Data Science', 'Sololearn', 'Sep 2022', 'sololearn-python-data-science'],
      ['Introduction to Data Science in Python', 'DataCamp', 'Jul 2022'],
      ['Intermediate Python', 'DataCamp', 'Jul 2022'],
      ['Introduction to Python', 'DataCamp', 'May 2022'],
      ['Introduction to R', 'DataCamp', 'Feb 2022']
    ]
  }
]

const totalCount = featured.length + collection.reduce((n, g) => n + g.items.length, 0)

const Certifications = () => {
  const sectionRef = useRef(null)
  const [showAll, setShowAll] = useState(false)
  const [openChip, setOpenChip] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section id="certifications" className="certifications-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">07.</span>
          <span className="title-text">Certifications</span>
        </h2>
        <div className="certifications-grid">
          {featured.map((cert) => (
            <CertPeek key={cert.title} title={cert.title} scans={cert.scans}>
              {(open) => (
                <div className="cert-card">
                  <div className="cert-card-top">
                    <span className="cert-card-icon">{cert.icon}</span>
                    <span className="cert-card-date">{cert.date}</span>
                  </div>
                  <h3 className="cert-card-title">{cert.title}</h3>
                  <p className="cert-card-issuer">{cert.issuer}</p>
                  {cert.detail && <p className="cert-card-detail">{cert.detail}</p>}
                  {(cert.scans || cert.verify) && (
                    <div className="cert-card-actions">
                      {cert.scans && (
                        <button className="cert-peek-view" onClick={() => open(0)}>view</button>
                      )}
                      {cert.verify && (
                        <a className="cert-peek-view" href={cert.verify} target="_blank" rel="noopener noreferrer">
                          verify
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </CertPeek>
          ))}

          <button
            className={`cert-card cert-card-more ${showAll ? 'open' : ''}`}
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            aria-controls="cert-collection"
          >
            <span className="cert-card-more-count">{totalCount}</span>
            <span>{showAll ? 'show less' : 'see all certifications'}</span>
            <FaChevronDown className="cert-card-more-chevron" aria-hidden="true" />
            <FaCertificate className="cert-card-more-sparkle" aria-hidden="true" />
          </button>
        </div>

        <div id="cert-collection" className={`cert-collection ${showAll ? 'open' : ''}`} hidden={!showAll}>
          {collection.map((group) => (
            <div key={group.issuer} className="cert-group">
              <h4 className="cert-group-title">{group.issuer}</h4>
              <ul className="cert-chips">
                {group.items.map(([title, issuer, date, scan]) => {
                  const body = (
                    <>
                      <span className="cert-chip-title">{title}</span>
                      <span className="cert-chip-meta">
                        {issuer ? `${issuer} · ` : ''}
                        {date}
                      </span>
                    </>
                  )
                  return scan ? (
                    <li key={title}>
                      <button
                        type="button"
                        className="cert-chip cert-chip-scan"
                        onClick={() => setOpenChip({ title, scans: [{ src: `${CERT_DIR}/${scan}.webp` }] })}
                        aria-label={`View ${title} certificate`}
                      >
                        {body}
                        <span className="cert-chip-view" aria-hidden="true">📜 view</span>
                      </button>
                    </li>
                  ) : (
                    <li key={title} className="cert-chip">{body}</li>
                  )
                })}
              </ul>
            </div>
          ))}
          <a
            className="cert-collection-linkedin"
            href="https://www.linkedin.com/in/avisinkaye/details/certifications/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin /> credentials on LinkedIn
          </a>
        </div>
        {openChip && (
          <CertLightbox title={openChip.title} scans={openChip.scans} startIndex={0} onClose={() => setOpenChip(null)} />
        )}
      </div>
    </section>
  )
}

export default Certifications
