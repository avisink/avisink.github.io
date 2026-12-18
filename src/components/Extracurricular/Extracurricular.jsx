import { useEffect, useRef, useState } from 'react'
import { Logo } from '../../data/logos'
import HobbiesGallery from '../HobbiesGallery/HobbiesGallery'
import './Extracurricular.css'

const badgeFor = (period) =>
  period === 'Current'
    ? { cls: 'now', label: 'now ✨' }
    : period === 'Previous'
      ? { cls: 'past', label: 'past era' }
      : { cls: 'year', label: period }

// uniform flip card: sticker + titles on the front, the details on the back
const ClubCard = ({ org, index }) => {
  const [flipped, setFlipped] = useState(false)
  const backRef = useRef(null)
  const frontRef = useRef(null)

  const flip = (next) => {
    setFlipped(next)
    // move focus to the face that's now showing
    requestAnimationFrame(() => (next ? backRef.current : frontRef.current)?.focus())
  }

  return (
    <article
      className={`club-card ${flipped ? 'is-flipped' : ''}`}
      style={{ '--o': index }}
    >
      <span className="club-tape" aria-hidden="true" />
      <div className="club-inner">
        <button
          ref={frontRef}
          type="button"
          className="club-face club-front"
          aria-expanded={flipped}
          aria-label={`${org.name}: show details`}
          tabIndex={flipped ? -1 : 0}
          onClick={() => flip(true)}
        >
          <span className="club-sticker" aria-hidden="true">
            {org.logo ? <Logo name={org.logo} className="club-logo" /> : org.emoji}
          </span>
          <h3 className="club-name">{org.name}</h3>
          <ul className="club-chips">
            {org.roles.map((role) => {
              const badge = badgeFor(role.period)
              return (
                <li key={role.title} className={`club-chip ${badge.cls}`}>
                  <span aria-hidden="true">{role.icon}</span>
                  <span className="club-chip-title">{role.title}</span>
                  <span className={`club-badge ${badge.cls}`}>{badge.label}</span>
                </li>
              )
            })}
          </ul>
          <span className="club-hint" aria-hidden="true">tap to flip ↻</span>
        </button>

        <div
          ref={backRef}
          className="club-face club-back"
          tabIndex={-1}
          aria-hidden={!flipped}
          onClick={(e) => {
            if (!e.target.closest('a')) flip(false)
          }}
        >
          <div className="club-back-head">
            <span className="club-back-emoji" aria-hidden="true">
              {org.logo ? <Logo name={org.logo} className="club-back-logo" /> : org.emoji}
            </span>
            <span className="club-back-name">{org.name}</span>
          </div>
          <div className="club-back-scroll">
            {org.roles.map((role) => (
              <div key={role.title} className="club-detail">
                <h4 className="club-detail-title">
                  <span aria-hidden="true">{role.icon}</span> {role.title}
                </h4>
                <p className="club-detail-desc">{role.description}</p>
                {role.link && (
                  <a
                    href={role.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="club-link"
                    tabIndex={flipped ? 0 : -1}
                  >
                    ▶ {role.linkLabel || 'Watch Presentation'}
                  </a>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            className="club-back-btn"
            tabIndex={flipped ? 0 : -1}
            onClick={(e) => {
              e.stopPropagation()
              flip(false)
            }}
          >
            ↺ flip back
          </button>
        </div>
      </div>
    </article>
  )
}

const Extracurricular = () => {
  const sectionRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('school')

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

  // Organizations with timeline/progression
  const organizations = [
    {
      name: 'SBT SPEAK Series',
      logo: 'htu',
      emoji: '🎙️',
      roles: [
        {
          title: 'Speaker',
          period: '2025',
          description: 'Spoke at the Inaugural SBT SPEAK series about "Computer Vision: How do Machines See?" - a foundational presentation exploring how machines interpret the world, from self-driving cars to medical diagnostics.',
          icon: '🎤',
          link: 'https://youtu.be/-R655k2DFoo?si=dLRZRHAtlDRheCAJ'
        }
      ]
    },
    {
      name: 'W.E.B. Du Bois Honors Program, HTU',
      logo: 'htu',
      emoji: '📜',
      roles: [
        {
          title: 'Honors Scholar',
          period: 'Current',
          description: 'Member of the W.E.B. Du Bois Honors Program and its Honors Mentorship Program.',
          icon: '🎓'
        },
        {
          title: '"Tenacity Tape" - Reginald F. Lewis Cinematic Challenge',
          period: '2026',
          description: 'Made a mini-documentary on "Why Should White Guys Have All the Fun?", the biography of Reginald F. Lewis. It goes through the book chapter by chapter and connects his blueprint for success to W.E.B. Du Bois\'s "Talented Tenth" and to my own academic and career goals.',
          icon: '🎬',
          link: '/watch',
          linkLabel: 'Watch Video'
        }
      ]
    },
    {
      name: 'Collegiate 100, HT Chapter',
      logo: 'collegiate100',
      emoji: '💯',
      roles: [
        {
          title: 'President',
          period: 'Previous',
          description: "Oversaw the chapter's operations, led initiatives, and represented the organization at campus and community events.",
          icon: '👑'
        },
        {
          title: 'Treasurer',
          period: 'Previous',
          description: 'Managed budgets and finances for the organization, supporting various initiatives.',
          icon: '💰'
        }
      ]
    },
    {
      name: 'Women in Tech, HT Chapter',
      emoji: '👩🏾‍💻',
      roles: [
        {
          title: 'President',
          period: 'Current',
          description: 'Lead initiatives to empower and support women pursuing careers in technology.',
          icon: '👑'
        }
      ]
    },
    {
      name: 'Math & Data Science Club (NSDC)',
      emoji: '➗',
      roles: [
        {
          title: 'President',
          period: 'Current',
          description: 'Lead efforts to engage students, provide personal and professional growth opportunities, and demystify the challenges of STEM through workshops, mentoring, and hands-on projects.',
          icon: '📐'
        }
      ]
    },
    {
      name: 'National Society of Black Engineers (NSBE)',
      logo: 'nsbe',
      emoji: '⚙️',
      roles: [
        {
          title: 'President',
          period: 'Current',
          description: "Lead the chapter's programming, connect members with engineering opportunities, and keep the community growing.",
          icon: '👑'
        },
        {
          title: 'Parliamentarian',
          period: 'Previous',
          description: 'Kept meetings running on proper parliamentary procedure and supported chapter activities.',
          icon: '⚖️'
        }
      ]
    },
    {
      name: 'Campus Technology & Library Learning Resources Committee',
      logo: 'htu',
      emoji: '📚',
      roles: [
        {
          title: 'SGA Appointed Student Member',
          period: 'Current',
          description: 'Help improve library resources based on student input.',
          icon: '📖'
        }
      ]
    },
    {
      name: 'Apple Coding Club, HTU',
      logo: 'apple',
      emoji: '🍎',
      roles: [
        {
          title: 'Member',
          period: 'Current',
          description: "Collaborating on building Swift-based applications, focusing on Apple's technology and software.",
          icon: '💻'
        }
      ]
    }
  ]


  const presidencies = organizations.filter((org) =>
    org.roles.some((role) => role.title === 'President' && role.period === 'Current')
  ).length

  return (
    <section id="extracurricular" className="extracurricular-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">04.</span>
          <span className="title-text">Extracurricular Activities</span>
        </h2>
        
        {/* Category Tabs */}
        <div className="extracurricular-tabs" role="tablist">
          <button
            role="tab"
            aria-selected={activeCategory === 'school'}
            className={`extracurricular-tab ${activeCategory === 'school' ? 'active' : ''}`}
            onClick={() => setActiveCategory('school')}
          >
            🏫 School Activities
          </button>
          <button
            role="tab"
            aria-selected={activeCategory === 'hobbies'}
            className={`extracurricular-tab ${activeCategory === 'hobbies' ? 'active' : ''}`}
            onClick={() => setActiveCategory('hobbies')}
          >
            🌌 Hobbies & Interests
          </button>
        </div>

        {/* School Extracurriculars */}
        {activeCategory === 'school' && (
          <>
            <p className="clubs-intro">
              currently president of {presidencies} orgs ✨ (plus a few other hats)
            </p>
            <div className="organizations-container">
              {organizations.map((org, orgIndex) => (
                <ClubCard key={org.name} org={org} index={orgIndex} />
              ))}
            </div>
          </>
        )}

        {/* Hobbies Gallery */}
        {activeCategory === 'hobbies' && (
          <HobbiesGallery />
        )}
      </div>
    </section>
  )
}

export default Extracurricular
