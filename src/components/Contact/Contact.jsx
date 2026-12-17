import { useEffect, useRef, useState } from 'react'
import { FaEnvelope, FaLinkedin, FaGithub, FaRegCopy, FaCheck, FaArrowRight } from 'react-icons/fa'
import './Contact.css'

const EMAIL = 'ayomidevanessa@gmail.com'

const socials = [
  { icon: <FaLinkedin />, label: 'LinkedIn', handle: 'avisinkaye', link: 'https://www.linkedin.com/in/avisinkaye' },
  { icon: <FaGithub />, label: 'GitHub', handle: 'avisink', link: 'https://github.com/avisink' }
]

const topics = ['SWE & AI/ML internships', 'research', 'hackathon teams', 'mentoring', 'just saying hi']

const Contact = () => {
  const sectionRef = useRef(null)
  const [copied, setCopied] = useState(false)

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

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" className="contact-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">08.</span>
          <span className="title-text">Get in Touch</span>
        </h2>

        <div className="contact-card-main">
          <span className="contact-blob contact-blob-1" aria-hidden="true" />
          <span className="contact-blob contact-blob-2" aria-hidden="true" />

          <p className="contact-kicker">
            <span className="contact-dot" aria-hidden="true" /> inbox open
          </p>
          <h3 className="contact-headline">
            Let&apos;s build something <span className="contact-highlight">cool</span>{' '}
            <span className="contact-nowrap">together 💜</span>
          </h3>
          <p className="contact-blurb">
            Whether it&apos;s an opportunity, a project idea, or you just want to talk tech over
            matcha, my inbox is always open.
          </p>

          <ul className="contact-topics" aria-label="Things I'd love to hear about">
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>

          <div className="contact-email-row">
            <a className="contact-email-btn" href={`mailto:${EMAIL}`}>
              <FaEnvelope /> Say hi <FaArrowRight className="contact-arrow" />
            </a>
            <button className={`contact-copy ${copied ? 'copied' : ''}`} onClick={copyEmail}>
              {copied ? <FaCheck /> : <FaRegCopy />}
              <span>{copied ? 'copied!' : EMAIL}</span>
            </button>
            <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
          </div>

          <div className="contact-socials">
            {socials.map((s) => (
              <a key={s.label} href={s.link} target="_blank" rel="noopener noreferrer" className="contact-social">
                {s.icon}
                <span className="contact-social-text">
                  <span className="contact-social-label">{s.label}</span>
                  <span className="contact-social-handle">@{s.handle}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <p className="contact-footer">
          designed &amp; built by Ayo with React, lots of purple and even more matcha 🍵 · {new Date().getFullYear()}
          <br />
          <small className="contact-credit">
            emoji by <a href="https://github.com/jdecked/twemoji" target="_blank" rel="noopener noreferrer">Twemoji</a> (CC-BY 4.0)
          </small>
        </p>
      </div>
    </section>
  )
}

export default Contact
