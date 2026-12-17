import { useEffect, useRef, useState } from 'react'
import { Logo, SKILL_LOGOS } from '../../data/logos'
import './Skills.css'

// Skills live in little jars, like candy
const JARS = [
  {
    label: 'languages I speak',
    note: '(to computers)',
    emoji: '🐍',
    skills: ['Python', 'JavaScript', 'Swift', 'Java', 'C/C++', 'R', 'SQL', 'HTML/CSS'],
  },
  {
    label: 'things I build with',
    note: 'apps & the web',
    emoji: '🛠️',
    skills: ['React', 'Node.js', 'Express', 'Flask', 'SwiftUI', 'Firebase', 'PostgreSQL', 'Prisma', 'Postman'],
  },
  {
    label: 'data & ML magic',
    note: 'my comfort zone',
    emoji: '🔮',
    skills: ['pandas', 'NumPy', 'scikit-learn', 'PyTorch', 'TensorFlow', 'OpenCV', 'Matplotlib', 'Seaborn', 'Jupyter', 'NLP', 'Computer Vision', 'Tableau', 'Web Scraping'],
  },
  {
    label: 'clouds, GPUs & agents',
    note: 'the fun new stuff',
    emoji: '☁️',
    skills: ['AWS', 'LLM Agents', 'MCP', 'Claude API', 'CUDA', 'GPUs (Jetson Nano)', 'Salesforce'],
  },
  {
    label: 'under the hood',
    note: 'nuts & bolts',
    emoji: '⚙️',
    skills: ['Data Structures & Algorithms', 'Linux/Unix', 'Bash', 'PowerShell', 'Git & GitHub', 'Cryptography'],
  },
  {
    label: 'human skills',
    note: 'equally important',
    emoji: '💬',
    skills: ['Public Speaking', 'Pitching', 'Leadership', 'Business Analytics', 'Excel · Sheets · Numbers', 'Slides · Keynote · PowerPoint', 'Word · Docs · Pages', 'Access'],
  },
]

const Skills = () => {
  const sectionRef = useRef(null)
  const [shaking, setShaking] = useState(false)

  useEffect(() => {
    const node = sectionRef.current
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    if (node) observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const shakeTimer = useRef(null)
  useEffect(() => () => clearTimeout(shakeTimer.current), [])

  const shake = () => {
    clearTimeout(shakeTimer.current)
    setShaking(false)
    requestAnimationFrame(() => setShaking(true))
    shakeTimer.current = setTimeout(() => setShaking(false), 1400)
  }

  return (
    <section id="skills" className="skills-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">05.</span>
          <span className="title-text">Skills</span>
        </h2>

        <div className="skills-topline">
          <p className="skills-intro">a shelf of jars, filled with things I know how to do ✨</p>
          <button type="button" className="shake-btn" onClick={shake}>
            🫙 shake the jars
          </button>
        </div>

        <div className={`jar-shelf ${shaking ? 'shaking' : ''}`}>
          {JARS.map((jar, j) => (
            <article key={jar.label} className="jar" style={{ '--j': j }}>
              <div className="jar-body">
                <div className="jar-lid" aria-hidden="true">
                  <span className="jar-ribbon" />
                </div>
                <div className="jar-glass">
                  <header className="jar-tag">
                    <span className="jar-emoji" aria-hidden="true">{jar.emoji}</span>
                    <h3>{jar.label}</h3>
                    <span className="jar-note">{jar.note}</span>
                  </header>
                  <ul className="jar-candies">
                    {jar.skills.map((skill, i) => (
                      <li key={skill} className="candy" style={{ '--i': i }}>
                        <Logo name={SKILL_LOGOS[skill]} className="candy-logo" size={14} />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
