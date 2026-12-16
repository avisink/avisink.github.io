import { useEffect, useState } from 'react'
import './GradCountdown.css'

// Commencement day, start of the day in Austin (CDT)
const GRAD_DAY = new Date('2027-05-08T00:00:00-05:00').getTime()
const CONFETTI = ['🎓', '✨', '💜', '🍰', '⭐', '🎉']

const pad = (n) => String(n).padStart(2, '0')

const timeLeft = () => {
  const ms = Math.max(0, GRAD_DAY - Date.now())
  const s = Math.floor(ms / 1000)
  return {
    done: ms === 0,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  }
}

const GradCountdown = () => {
  const [t, setT] = useState(timeLeft)
  const [bursts, setBursts] = useState([])

  useEffect(() => {
    const id = setInterval(() => setT(timeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const celebrate = () => {
    const id = Date.now()
    const pieces = Array.from({ length: 14 }, (_, i) => ({
      emoji: CONFETTI[i % CONFETTI.length],
      angle: (i / 14) * 360 + Math.random() * 20,
      dist: 60 + Math.random() * 70,
    }))
    setBursts((b) => [...b, { id, pieces }])
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1200)
  }

  const units = [
    ['days', t.days],
    ['hrs', pad(t.hours)],
    ['min', pad(t.minutes)],
    ['sec', pad(t.seconds)],
  ]

  return (
    <div className="grad-countdown">
      <button type="button" className="grad-cap" onClick={celebrate} aria-label="Celebrate">
        <span aria-hidden="true">🎓</span>
        {bursts.map((b) =>
          b.pieces.map((p, i) => (
            <span
              key={`${b.id}-${i}`}
              className="grad-confetti"
              aria-hidden="true"
              style={{ '--a': `${p.angle}deg`, '--d': `${p.dist}px` }}
            >
              {p.emoji}
            </span>
          ))
        )}
      </button>
      <div className="grad-body">
        {t.done ? (
          <p className="grad-label">
            <strong>Class of 2027</strong> · officially a Huston-Tillotson grad! 🎉
          </p>
        ) : (
          <>
            <p className="grad-label">
              <strong>Class of 2027</strong> · countdown to graduation
            </p>
            <div className="grad-units" role="timer" aria-label={`${t.days} days until graduation on May 8, 2027`}>
              {units.map(([label, value]) => (
                <span key={label} className="grad-unit" aria-hidden="true">
                  <span className="grad-num">{value}</span>
                  <span className="grad-unit-label">{label}</span>
                </span>
              ))}
            </div>
            <p className="grad-note">until May 8, 2027 (not that I&apos;m counting)</p>
          </>
        )}
      </div>
    </div>
  )
}

export default GradCountdown
