import { useEffect, useRef } from 'react'
import { FaCertificate, FaMicrochip, FaRocket, FaLinkedin } from 'react-icons/fa'
import CertPeek from '../CertPeek/CertPeek'
import './Certifications.css'

const CERT_DIR = '/certificates'

const certifications = [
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

const Certifications = () => {
  const sectionRef = useRef(null)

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
          {certifications.map((cert) => (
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
                  <div className="cert-card-actions">
                    <button className="cert-peek-view" onClick={() => open(0)}>view</button>
                    {cert.verify && (
                      <a className="cert-peek-view" href={cert.verify} target="_blank" rel="noopener noreferrer">
                        verify
                      </a>
                    )}
                  </div>
                </div>
              )}
            </CertPeek>
          ))}

          <a
            className="cert-card cert-card-more"
            href="https://www.linkedin.com/in/avisinkaye/details/certifications/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="cert-card-more-icon" />
            <span>more on LinkedIn</span>
            <FaCertificate className="cert-card-more-sparkle" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Certifications
