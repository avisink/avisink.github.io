import { useEffect, useState } from 'react'
import './GradCountdown.css'

// Commencement day, start of the day in Austin (CDT)
const GRAD_DAY = new Date('2027-05-08T00:00:00-05:00').getTime()
// Roughly when senior year kicked off, for the little flight-progress bar
const SENIOR_START = new Date('2026-08-17T00:00:00-05:00').getTime()
const CONFETTI = ['🎓', '✨', '💜', '🍰', '⭐', '🎉', '🦋']

const pad = (n) => String(n).padStart(2, '0')

const timeLeft = () => {
  const now = Date.now()
  const ms = Math.max(0, GRAD_DAY - now)
  const s = Math.floor(ms / 1000)
  const progress = Math.min(1, Math.max(0, (now - SENIOR_START) / (GRAD_DAY - SENIOR_START)))
  return {
    done: ms === 0,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    progress,
  }
}

// A cheeky status line that changes as the big day gets closer
const vibe = (days) => {
  if (days > 120) return 'cruising altitude · plenty of time for tiramisu runs 🍰'
  if (days > 60) return 'seatbelt sign is on · thesis-mode activated 📚'
  if (days > 30) return 'beginning our descent · cap & gown loading 🎓'
  if (days > 7) return 'final approach!! somebody steam the gown 👗'
  return 'LANDING THIS WEEK 😭💜 pls clap'
}

// Each digit remounts when it changes, so it gets a little flip
const Flip = ({ value }) => (
  <span className="flip">
    {value}
  </span>
)

const GradCountdown = () => {
  const [t, setT] = useState(timeLeft)
  const [bursts, setBursts] = useState([])

  useEffect(() => {
    const id = setInterval(() => setT(timeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const celebrate = () => {
    const id = Date.now()
    const pieces = Array.from({ length: 18 }, (_, i) => ({
      emoji: CONFETTI[i % CONFETTI.length],
      angle: (i / 18) * 360 + Math.random() * 20,
      dist: 70 + Math.random() * 90,
      spin: Math.random() * 720 - 360,
    }))
    setBursts((b) => [...b, { id, pieces }])
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1300)
  }

  const units = [
    ['days', String(t.days)],
    ['hrs', pad(t.hours)],
    ['min', pad(t.minutes)],
    ['sec', pad(t.seconds)],
  ]

  return (
    <div className="boarding-pass">
      <div className="bp-main">
        <div className="bp-top">
          <span className="bp-airline">✈ HT AIRWAYS</span>
          <span className="bp-flight">flight HT2027</span>
        </div>

        <div className="bp-route">
          <div className="bp-city">
            <b>AUS</b>
            <small>senior year</small>
          </div>
          <div className="bp-path">
            <span
              className="bp-bar"
              role="progressbar"
              aria-label="senior year progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(t.progress * 100)}
            >
              <span className="bp-fill" style={{ width: `${t.progress * 100}%` }} />
            </span>
            <span className="bp-pct">{Math.round(t.progress * 100)}% of senior year</span>
          </div>
          <div className="bp-city bp-dest">
            <b>GRAD</b>
            <small>the stage 🎓</small>
          </div>
        </div>

        {t.done ? (
          <p className="bp-landed">🎉 we have landed · officially a Huston-Tillotson grad!</p>
        ) : (
          <>
            <div className="bp-units" role="timer" aria-label={`${t.days} days until graduation on May 8, 2027`}>
              {units.map(([label, value]) => (
                <span key={label} className="bp-unit" aria-hidden="true">
                  <span className="bp-num">
                    {value.split('').map((d, i) => (
                      <Flip key={`${label}-${i}-${d}`} value={d} />
                    ))}
                  </span>
                  <span className="bp-unit-label">{label}</span>
                </span>
              ))}
            </div>
            <p className="bp-vibe">{vibe(t.days)}</p>
          </>
        )}
      </div>

      <div className="bp-stub">
        <div className="bp-stub-row">
          <span>passenger</span>
          <b>AYO 💜</b>
        </div>
        <div className="bp-stub-row">
          <span>lands</span>
          <b>MAY 8, 2027</b>
        </div>
        <div className="bp-stub-row">
          <span>seat</span>
          <b>CLASS OF &apos;27</b>
        </div>
        <button type="button" className="grad-cap" onClick={celebrate} aria-label="Celebrate graduation">
          <span aria-hidden="true">🎓</span>
          {bursts.map((b) =>
            b.pieces.map((p, i) => (
              <span
                key={`${b.id}-${i}`}
                className="grad-confetti"
                aria-hidden="true"
                style={{ '--a': `${p.angle}deg`, '--d': `${p.dist}px`, '--s': `${p.spin}deg` }}
              >
                {p.emoji}
              </span>
            ))
          )}
        </button>
        <span className="bp-tap">tap the cap!</span>
        <span className="bp-barcode" aria-hidden="true" />
      </div>
    </div>
  )
}

export default GradCountdown
