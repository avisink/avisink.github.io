import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import './Projects.css'
import { Logo } from '../../data/logos'

const Projects = () => {
  const sectionRef = useRef(null)
  const [expandedCards, setExpandedCards] = useState(new Set())
  const [showAll, setShowAll] = useState(false)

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

  // The first FEATURED projects always show; the rest are "side quests" behind a toggle
  const FEATURED = 9
  const projects = [
    {
      title: 'Flow: Neighborhood Recommender',
      emoji: '🏙️',
      description: 'A responsible-AI prototype built with Flow that helps newcomers to Miami compare neighborhoods: a grounded recommender, an MCP server and an LLM agent. I built the evaluation harness (Precision@3/5, cosine similarity, budget-filter pass rate), the Census ACS data pulls, and an NLP theme extractor that powers the crowd_themes MCP tool.',
      tags: ['Python', 'pandas', 'scikit-learn', 'MCP'],
      link: 'https://github.com/Break-Through-Tech/Flow-1A-responsible-ai-prototype-for-personalized-neighborhood-recommendations',
      type: 'github',
      period: 'Sep 2026 – Dec 2026',
      location: 'Break Through Tech AI Studio'
    },
    {
      title: 'Texas Flu Season Model',
      emoji: '🦠',
      description: 'How much would a 20% cut in flu transmission for two weeks in December lower the peak of a Texas flu season? A mechanistic SIR model calibrated on CDC emergency-room data says about 2.1 percentage points of ER visits (95% interval 1.7 to 2.3). Validated on the held-out 2024–25 season, with a bootstrap interval, a convergence study and 8 verification tests.',
      tags: ['Python', 'NumPy', 'Matplotlib', 'Modeling'],
      link: 'https://github.com/avisink/COSC_4367_TX_Flu_Model',
      type: 'github',
      period: 'Fall 2026',
      location: 'Huston-Tillotson University'
    },
    {
      title: 'Patient Health Clustering',
      emoji: '🩺',
      description: 'Team final project for Intro to Data Science: unsupervised K-Means segmentation of 300 patients into three health profiles from six measurements (age, BMI, cholesterol, resting heart rate, exercise and sleep), read back in real units and visualized with PCA.',
      tags: ['Python', 'scikit-learn', 'Matplotlib', 'Jupyter'],
      link: 'https://github.com/avisink/COSC_3327_Patient_Clustering',
      demoLink: 'https://colab.research.google.com/github/avisink/COSC_3327_Patient_Clustering/blob/main/Data_Science_Clustering_Final_Project.ipynb',
      type: 'github',
      period: 'Fall 2026',
      location: 'Huston-Tillotson University'
    },
    {
      title: 'Transition Copilot',
      emoji: '📑',
      description: 'Built with Team 16 at the LPL hackathon: an AWS-powered prototype that helps advisors review account-transfer packets. Textract pulls document evidence, Lambda runs deterministic checks, Amazon Bedrock (Nova Micro) explains the findings through a tool-using review assistant, and a human records the final decision.',
      tags: ['React', 'Flask', 'AWS', 'Bedrock'],
      link: 'https://github.com/BibAcharya05/Transition_Copilot',
      type: 'github',
      period: '2026',
      location: 'LPL Hackathon'
    },
    {
      title: 'RAMEngage',
      emoji: '🐏',
      description: 'A SwiftUI iOS app (built with Joy Itodo) that turns campus involvement at Huston-Tillotson into a game: students earn points for events, weekly challenges, volunteering and supporting East Austin businesses, then climb a campus leaderboard. Orgs post events and check students in with a QR code. The sequel to RamCore.',
      tags: ['Swift', 'SwiftUI', 'iOS'],
      link: 'https://github.com/avisink/RAMEngage',
      type: 'github',
      period: '2026',
      location: 'Huston-Tillotson University'
    },
    {
      title: 'PILOTForce',
      emoji: '🧭',
      description: 'Team 23 at the Futureforce Hackathon 2026: an agentic onboarding tool. Managers configure requirements, a Claude-powered agent generates a personalized checklist and watches progress, humans stay in the loop for approvals, and new hires build AI literacy from day one.',
      tags: ['React', 'Node.js', 'Express', 'Claude API'],
      link: 'https://github.com/Tofuwang45/PILOTforce',
      type: 'github',
      period: 'July 2026',
      location: 'Futureforce Hackathon'
    },
    {
      title: 'VolunteerGo',
      emoji: '🤝',
      description: 'A team-built, gamified volunteer-matching platform tackling low long-term volunteer engagement, with embedding-based opportunity search, rewards-based participation tracking and community-building tools.',
      tags: ['React', 'Node.js', 'Python', 'Firebase'],
      link: 'https://github.com/ftl-pod/VolunteerGo',
      demoLink: 'https://www.loom.com/share/5354b615e44840668194fdd97f940cff',
      type: 'github',
      period: 'June 2025 – August 2025',
      location: 'San Francisco, CA'
    },
    {
      title: 'RamCore',
      emoji: '🏆',
      description: 'Taking 1st place with my teammate, RamCore was built for the 2025 HBCU Apple Coding Club competition at Huston-Tillotson\'s Inaugural AiCON. A campus app with a real-time shuttle tracker and rideshare feature, Rammy (an AI chatbot powered by Gemini for advisor assistance), and tutoring schedules, designed around HBCU campus life.',
      tags: ['Swift', 'iOS', 'Gemini'],
      link: 'https://github.com/avisink/RamCore',
      demoLink: 'https://drive.google.com/file/d/1wdEnz3cOgaMzlHpZaIJewbC0z0g3_YiL/view?usp=sharing',
      type: 'github',
      period: '2025',
      location: 'Huston-Tillotson University'
    },
    {
      title: 'Health Risk Intelligence Platform',
      emoji: '❤️‍🩹',
      description: 'Unsupervised health-persona discovery on 246K survey records: K-Means and PCA clustering across age groups and US states and territories, heading toward a dashboard where you enter your info (age group, state, BMI, lifestyle) and see risk levels for diabetes, heart attack, COPD and more. Work in progress.',
      tags: ['Python', 'pandas', 'scikit-learn'],
      link: 'https://github.com/avisink/Health_ML_Project',
      type: 'github',
      period: 'Ongoing',
      location: 'Remote'
    },
    {
      title: 'StudyBuddy',
      emoji: '📝',
      description: 'Paste your notes, get a quiz. Generates multiple-choice, true/false, fill-in-the-blank and short-answer questions at three difficulty levels, powered locally by Ollama and Llama 3, with a built-in fallback so it still works offline.',
      tags: ['Python', 'Flask', 'Llama 3'],
      link: 'https://github.com/avisink/aistudybuddy',
      type: 'github',
      period: '2025',
      location: 'Remote'
    },
    {
      title: 'ireNet',
      emoji: '📦',
      description: 'A group project to practice building databases: a simplified full-stack service that matches donors (who want to give items like canned food, clothes or supplies) with the organizations that distribute them.',
      tags: ['SQL', 'Full-stack'],
      link: 'https://github.com/avisink/irenet',
      type: 'github',
      period: '2025',
      location: 'Remote'
    },
    {
      title: 'Object Detection for Robotics (ASABE)',
      emoji: '🤖',
      logo: 'asabe',
      description: 'A high-accuracy object detection and classification algorithm built with OpenCV to boost our robot\'s performance at the ASABE robotics competition, with RTSP video streaming, CSV data logging and custom launch files.',
      tags: ['Python', 'OpenCV', 'Jetson Nano'],
      link: 'https://github.com/A-wakil/src/tree/main/jetson_ayo',
      type: 'github',
      period: 'January 2024 – June 2024',
      location: 'Anaheim, CA'
    },
    {
      title: 'Data Analysis Projects (DataCamp & NSDC)',
      emoji: '📊',
      logo: 'nebdhub',
      description: 'Processing and analyzing large datasets (NYC transportation data) with Python and geospatial mapping to find trends, patterns and anomalies, plus dashboards summarizing key insights and support for data cleaning and quality checks.',
      tags: ['Python', 'Geospatial', 'Dashboards'],
      link: 'https://www.datacamp.com/datalab/w/f11c19b8-2486-47d6-84a9-d6f3c43d746b/edit',
      type: 'external',
      period: '2022 – 2025',
      location: 'Remote'
    },
    {
      title: 'This Portfolio',
      emoji: '💜',
      description: 'The very site you are on: React and Vite, lots of purple, a constellation of hobbies, a graduation countdown, and more sparkles than strictly necessary.',
      tags: ['React', 'Vite', 'CSS'],
      link: 'https://github.com/avisink/avisink.github.io',
      demoLink: 'https://avisink.github.io',
      type: 'github',
      period: '2025 – now',
      location: 'Remote'
    },
    {
      title: 'KudosBoard',
      emoji: '🎉',
      description: 'A full-stack group project to practice collaboration: create and manage boards, post cards with GIPHY GIFs, upvote, search and filter, and organize by category.',
      tags: ['React', 'Node.js', 'PostgreSQL'],
      link: 'https://github.com/avisink/kudosboard',
      demoLink: 'https://www.loom.com/share/51c1bf5f61914477a2510b309a476ee6',
      type: 'github',
      period: '2025',
      location: 'Remote'
    },
    {
      title: 'Sudoku Puzzle Solver',
      emoji: '🧩',
      description: 'A Sudoku game in Python and Pygame with an interactive GUI, an auto-solve algorithm, difficulty levels that ramp up, built-in timers, and simple controls for placing numbers and moving around the puzzle.',
      tags: ['Python', 'Pygame'],
      link: 'https://github.com/avisink/sudoku',
      type: 'github',
      period: '2024 – 2025',
      location: 'Remote'
    },
    {
      title: 'Student Store',
      emoji: '🛍️',
      description: 'Practice taking over existing code and continuing it with agile habits: a full-stack e-commerce app with product and order management, CRUD operations, transactions and a shopping cart.',
      tags: ['Prisma', 'PostgreSQL', 'React'],
      link: 'https://github.com/avisink/student-store',
      demoLink: 'https://www.canva.com/design/DAGrgZQ-u84/1NDTPZcoLyDEMX-8wcW4XA/watch?utm_content=DAGrgZQ-u84&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h1fc28febb4',
      type: 'github',
      period: '2025',
      location: 'Remote'
    },
    {
      title: 'Flixster',
      emoji: '🎬',
      description: 'A movie browser on The Movie Database API: a movie grid, search, sorting, detail pop-ups with embedded trailers, favorite and watched tracking, and responsive, accessible design. Deployed on Render.',
      tags: ['React', 'TMDB API'],
      link: 'https://github.com/avisink/flixster-unit3',
      demoLink: 'https://avisink-flixster.onrender.com/',
      type: 'github',
      period: '2025',
      location: 'Remote'
    },
    {
      title: 'Music Playlist Explorer',
      emoji: '🎧',
      description: 'An interactive playlist app with dynamic rendering, a playlist details modal, likes, a shuffle button, and a featured page that picks a random playlist.',
      tags: ['JavaScript', 'HTML/CSS'],
      link: 'https://github.com/avisink/music-playlist-explorer',
      demoLink: 'https://music-playlist-explorer-by-ayo.netlify.app/',
      type: 'github',
      period: '2025',
      location: 'Remote'
    },
    {
      title: 'Globetrotter',
      emoji: '🌍',
      description: 'A travel site with destination info, top attractions, a photo gallery and guide pages (food, stays, events), built with Flexbox and CSS Grid, dropdown navigation and a newsletter form.',
      tags: ['HTML/CSS'],
      link: 'https://github.com/avisink/globetrotter',
      demoLink: 'https://drive.google.com/file/d/1Lnk492MH19kasvn8ZKx0cqiTdUCg00NJ/preview',
      type: 'github',
      period: '2025',
      location: 'Remote'
    }
  ]

  const toggleCard = (index) => {
    setExpandedCards(prev => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }

  return (
    <section id="projects" className="projects-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">02.</span>
          <span className="title-text">Projects</span>
        </h2>
        <div className="projects-grid">
          {(showAll ? projects : projects.slice(0, FEATURED)).map((project, index) => {
            const isExpanded = expandedCards.has(index)
            return (
              <div 
                key={project.title}
                className={`project-card ${isExpanded ? 'expanded' : ''}`}
                onClick={() => toggleCard(index)}
              >
                <div className="project-card-inner">
                  <div className="project-header">
                    <div className="project-icon-wrapper">
                      {project.logo ? (
                        <span className="project-emoji has-logo" aria-hidden="true">
                          <Logo name={project.logo} className="project-logo" />
                        </span>
                      ) : (
                        <span className="project-emoji" aria-hidden="true">{project.emoji}</span>
                      )}
                    </div>
                    <div className="project-links" onClick={(e) => e.stopPropagation()}>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                        aria-label={`View ${project.title} on ${project.type === 'github' ? 'GitHub' : 'external site'}`}
                      >
                        {project.type === 'github' ? (
                          <FaGithub className="link-icon" />
                        ) : (
                          <FaExternalLinkAlt className="link-icon" />
                        )}
                      </a>
                      {project.demoLink && (
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link demo-link"
                          aria-label={`View ${project.title} demo`}
                          title="View Demo"
                        >
                          <FaExternalLinkAlt className="link-icon" />
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  {project.period && (
                    <p className="project-meta">
                      <span className="project-period">{project.period}</span>
                      {project.location && <span className="project-location"> • {project.location}</span>}
                    </p>
                  )}
                  {project.tags && (
                    <ul className="project-tags" aria-label="Built with">
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}
                  <div className={`project-description-wrapper ${isExpanded ? 'expanded' : ''}`}>
                    <div className="project-description-content">
                      <p className="project-description">{project.description}</p>
                    </div>
                  </div>
                  <div className="project-expand-hint">
                    {isExpanded ? 'tap to fold ↑' : 'tap to read more ✨'}
                  </div>
                </div>
                <div className="project-reveal-effect"></div>
              </div>
            )
          })}
        </div>
        <div className="projects-more">
          <button type="button" className="projects-more-btn" onClick={() => setShowAll((v) => !v)}>
            {showAll ? 'fold the side quests back up ↑' : `✨ ${projects.length - FEATURED} more side quests`}
          </button>
        </div>
      </div>
    </section>
  )
}

export default Projects
