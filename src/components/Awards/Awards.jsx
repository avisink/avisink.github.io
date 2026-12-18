import { useEffect, useRef } from 'react'
import CertPeek from '../CertPeek/CertPeek'
import './Awards.css'
import { Logo } from '../../data/logos'

const scan = (name, label) => ({
  src: `/certificates/${name}.webp`,
  thumb: `/certificates/${name}-thumb.webp`,
  label
})

const Awards = () => {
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

  const awards = [
    {
      title: 'Top Ranking in Computer Science',
      issuer: 'Huston-Tillotson University',
      year: ['2026-2027'],
      level: 'Academic Year',
      icon: '💻',
      sortYear: 2027,
      scans: [scan('top-ranking-cs-2026-2027')]
    },
    {
      title: '1st Place, BSA: The Pitch',
      issuer: 'HT School of Business & Technology · with Joy Itodo (Core Campus Solutions)',
      year: ['2026'],
      level: 'Competition',
      icon: '🏆',
      logo: 'htu',
      sortYear: 2026,
      scans: [scan('bsa-pitch-1st-place')]
    },
    {
      title: 'Best Presenter from Huston-Tillotson University',
      issuer: ' International Conference on Science, Technology, Engineering, Mathematics, and Education 2025 (2025)',
      year: ['2025'],
      level: 'Competition',
      icon: '🎤',
      sortYear: 2025
    },
    {
      title: 'Apple Coding Club Competition Winner',
      issuer: 'Huston-Tillotson University',
      year: ['2025'],
      level: 'Competition',
      icon: '🍎',
      sortYear: 2025
    },
    {
      title: "Dean's List",
      issuer: 'Huston-Tillotson University',
      year: ['2023-2024', '2024-2025'],
      level: 'Academic Year',
      icon: '⭐',
      sortYear: 2025,
      scans: [scan('deans-list-2024-2025', '2024-2025'), scan('deans-list-2023-2024', '2023-2024')]
    },
    {
      title: 'Honor Roll',
      issuer: 'Huston-Tillotson University',
      year: ['2023-2024', '2024-2025'],
      level: 'Academic Year',
      icon: '🏅',
      sortYear: 2025
    },
    {
      title: 'W.E.B. DuBois Honors Scholarship',
      issuer: 'Huston-Tillotson University',
      year: ['2023'],
      level: 'College',
      icon: '📜',
      sortYear: 2023
    },
    {
      title: 'Premium Award for Academic and Behavioral Excellence',
      issuer: 'Preston-International School',
      year: ['2021'],
      level: 'High School',
      icon: '🌟',
      sortYear: 2021
    }
  ].sort((a, b) => b.sortYear - a.sortYear)

  return (
    <section id="awards" className="awards-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">06.</span>
          <span className="title-text">Awards</span>
        </h2>
        <p className="awards-intro">the fridge door of achievements 🧲 hover the shiny ones to peek at the certificate</p>
        <div className="awards-grid">
          {awards.map((award) => (
            <CertPeek key={award.title} title={award.title} scans={award.scans}>
              {(open) => (
                <div className="award-card">
                  <div className="rosette" aria-hidden="true">
                    <span className="rosette-tail rosette-tail-l" />
                    <span className="rosette-tail rosette-tail-r" />
                    <span className="rosette-disc">
                      {award.logo ? (
                        <span className="rosette-logo-wrap">
                          <Logo name={award.logo} className="rosette-logo" />
                        </span>
                      ) : (
                        <span className="rosette-emoji">{award.icon}</span>
                      )}
                    </span>
                  </div>
                  <h3 className="award-title">{award.title}</h3>
                  <p className="award-issuer">{award.issuer}</p>
                  <div className="award-meta">
                    <div className="award-years">
                      {award.year.map((year) => (
                        <span key={year} className="award-year">{year}</span>
                      ))}
                    </div>
                    <span className="award-level">{award.level}</span>
                  </div>
                  {award.scans && (
                    <button className="cert-peek-view" onClick={() => open(0)}>
                      {award.scans.length > 1 ? 'view certificates' : 'view certificate'}
                    </button>
                  )}
                </div>
              )}
            </CertPeek>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Awards
