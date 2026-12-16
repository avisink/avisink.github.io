import { useEffect, useRef, useState } from 'react'
import HobbiesGallery from '../HobbiesGallery/HobbiesGallery'
import './Extracurricular.css'

// Giphy API helper function
const fetchGiphyGif = async (searchTerm, apiKey) => {
  try {
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${encodeURIComponent(searchTerm)}&limit=1&rating=g&lang=en`
    )
    const data = await response.json()
    if (data.data && data.data.length > 0) {
      return data.data[0].images.original.url
    }
    // Fallback to a default GIF if no results
    return `https://media.giphy.com/media/3o7aD2saQpm4jHuPy0/giphy.gif`
  } catch (error) {
    console.error(`Error fetching GIF for ${searchTerm}:`, error)
    // Fallback to a default GIF on error
    return `https://media.giphy.com/media/3o7aD2saQpm4jHuPy0/giphy.gif`
  }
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
      emoji: '💯',
      roles: [
        {
          title: 'President',
          period: 'Current',
          description: "Oversee the chapter's operations, lead initiatives, and represent the organization at campus and community events.",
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
      emoji: '⚙️',
      roles: [
        {
          title: 'Parliamentarian',
          period: 'Current',
          description: 'Ensure meetings follow proper parliamentary procedure and support chapter activities.',
          icon: '⚖️'
        }
      ]
    },
    {
      name: 'Campus Technology & Library Learning Resources Committee',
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
                <article key={org.name} className="club-card" style={{ '--o': orgIndex }}>
                  <span className="club-tape" aria-hidden="true" />
                  <header className="club-head">
                    <span className="club-sticker" aria-hidden="true">{org.emoji}</span>
                    <h3 className="club-name">{org.name}</h3>
                  </header>
                  <ul className="club-roles">
                    {org.roles.map((role) => (
                      <li key={role.title} className={`club-role ${role.period === 'Current' ? 'is-now' : ''}`}>
                        <div className="club-role-head">
                          <span className="club-role-icon" aria-hidden="true">{role.icon}</span>
                          <h4 className="club-role-title">{role.title}</h4>
                          <span className={`club-badge ${role.period === 'Current' ? 'now' : role.period === 'Previous' ? 'past' : 'year'}`}>
                            {role.period === 'Current' ? 'now ✨' : role.period === 'Previous' ? 'past era' : role.period}
                          </span>
                        </div>
                        <p className="club-role-desc">{role.description}</p>
                        {role.link && (
                          <a href={role.link} target="_blank" rel="noopener noreferrer" className="club-link">
                            ▶ {role.linkLabel || 'Watch Presentation'}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </article>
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
