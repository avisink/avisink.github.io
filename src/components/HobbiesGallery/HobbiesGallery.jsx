import { useEffect, useRef, useState } from 'react'
import TravelJournal from '../TravelJournal/TravelJournal'
import { travels, TIMELINE_CITY_COUNT } from '../../data/travels'
import './HobbiesGallery.css'

const TIRAMISU_MAIL =
  'mailto:ayomidevanessa@gmail.com?subject=' +
  encodeURIComponent('Tiramisu spot for you 🍰') +
  '&body=' +
  encodeURIComponent('Hi Ayo! You NEED to try the tiramisu at: ')

const GIFS = {
  'Hiking':
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNzRzNGpwZHBhamJtOWMzcXFoOWQ2ZGl3bWdiYTdtMmk4YWI3OGpkcyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3oxRmGNqKwCzJ0AwPC/giphy.gif',
  'Taking Walks':
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3Y3VyZGEycHZheHFteW9iOWo2aHFvYXFnbjNkeDhzcWN4NzgzOThldSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/os35W3MqeIoRVNMhL9/giphy.gif',
  'Matcha & Boba Adventures':
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZm92ZW9haGI2aXR1Y2UwMmhvajNlcmU2bjdqcjU2ZThtZjI4OGxlMCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/mBmtzfK6Iwyv4ZUaIY/giphy.gif',
  'Exploring Cafes':
    'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExbG1ocjVnYmN0NzMzY2FmODRtNDJ6a2lzMWI3MjFhdGI2Zmx2dnFpaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/M4ecx9P2jI4tq/giphy.gif',
  'Photography':
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExcmR6czVuc2ZrbGJiczI2eXRpa2M1OWxmc3BvYXpwdGZwM2hqbXo4NCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xhX1qFxqmDNHG/giphy.gif',
  'Reading':
    'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExYTAwZ2xuc3p4bHl4aGRuczZzZDFoOXBobGk0dHc1emUwanZqYmc1ayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/BwStBxZnY7wkr8xltb/giphy.gif',
  'Concerts & Live Music':
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NXpibWRybHpscGk2a3hndTlzc3hkNzVia3lod3V2MTN2MGM5dmIybCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/e9CiQSgEeoOQHWc3Lc/giphy.gif',
  'Karaoke':
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHpmZjFlN296NXN6dmRnMTk1czY0YjZhNWZ6ZDF6bXBiOHFycnZ1YyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/143qWPF33HtSTK/giphy.gif',
  'Embroidery & Sewing':
    'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExbWY2ZnRxeWJidXBwYnN4andyMTExZmxma3NvNTZhaG0xc3gwczZsciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ine8PGgmMa3iYGEstv/giphy.gif',
  'Jewelry':
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnluaGFxcjl0amIyd2FvZmF3ZHU4aXVkdWNydmY5NnczcGJoczE4ayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/ojgdxoHHinrAk/giphy.gif',
  'Perfumes & Scents':
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNzZoY2t3dXpseWpvZXc1bnYyem5tZzdxZTl2aDlvMDVyMTlsdDAyMSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/FAWjcnH16E276/giphy.gif',
  'Skincare':
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeXdhZ3M2d2MzdXk5YXU3M2hldXhpY3Vhc28xem9hODd5b3dlN2g4YiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/xUA7bhMcvSkSoJDsis/giphy.gif',
  'Arcade':
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZmprOG5kMmFocmhlYnJlMG45bW10ZmpmcGxndnZ5M3NhaGJzNjg5MSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/vtN0pqbjNojx6/giphy.gif',
  'Rollercoasters':
    'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExcTA4dzZ4c2R0bHI2d2h2MHFmMGh6bmFrMnU4OW9zczZkMWY0ejU2NSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/V8PO3o4IIPgCiIMnme/giphy.gif',
  'Skydiving':
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZzhpZmNhNWkxMDl4dWZ0M2tlanMwYmx1YjNxbTI1M2o0N3BkcHdvOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Aa194ry9GKAppGCLE5/giphy.gif',
  'Bungee Jumping':
    'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExMHI4cno3NzllOWxqaTl3dWo0cTQ1bzJ1ZGJxNmgxbnk5ZjQzNG8zeCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/126zLyY8WlTNIY/giphy.gif',
}

// Each hobby is a star. `d` is its [x, y] spot (in %) on the wide desktop sky,
// `m` is its spot on the tall phone sky. `c` is the constellation it belongs to.
const STARS = [
  { id: 'tiramisu', text: 'Tiramisu', emoji: '🍰', north: true, d: [50, 13], m: [50, 8] },
  { id: 'hiking', text: 'Hiking', emoji: '🥾', c: 'wanderer', d: [9, 34], m: [13, 22] },
  { id: 'walks', text: 'Taking Walks', emoji: '🚶‍♀️', c: 'wanderer', d: [19, 52], m: [28, 33] },
  { id: 'stargazing', text: 'Stargazing', emoji: '🔭', c: 'wanderer', d: [8, 72], m: [11, 45] },
  { id: 'photo', text: 'Photography', emoji: '📸', c: 'wanderer', d: [28, 68], m: [35, 47] },
  { id: 'travel', text: 'Traveling', emoji: '✈️', c: 'wanderer', d: [25, 85], m: [45, 59] },
  { id: 'matcha', text: 'Matcha & Boba Adventures', emoji: '🧋', c: 'teacup', d: [33, 30], m: [64, 20] },
  { id: 'cafes', text: 'Exploring Cafes', emoji: '☕', c: 'teacup', d: [43, 44], m: [86, 15] },
  { id: 'reading', text: 'Reading', emoji: '📚', c: 'teacup', d: [37, 56], m: [80, 31] },
  { id: 'concerts', text: 'Concerts & Live Music', emoji: '🎵', c: 'micdrop', d: [60, 34], m: [60, 42] },
  { id: 'karaoke', text: 'Karaoke', emoji: '🎤', c: 'micdrop', d: [70, 24], m: [85, 46] },
  { id: 'arcade', text: 'Arcade', emoji: '🎮', c: 'micdrop', d: [67, 50], m: [70, 58] },
  { id: 'embroidery', text: 'Embroidery & Sewing', emoji: '🧵', c: 'glowup', d: [81, 40], m: [14, 63] },
  { id: 'jewelry', text: 'Jewelry', emoji: '💎', c: 'glowup', d: [92, 31], m: [33, 70] },
  { id: 'perfume', text: 'Perfumes & Scents', emoji: '🌸', c: 'glowup', d: [91, 58], m: [13, 82] },
  { id: 'skincare', text: 'Skincare', emoji: '✨', c: 'glowup', d: [80, 67], m: [36, 87] },
  { id: 'coasters', text: 'Rollercoasters', emoji: '🎢', c: 'daredevil', d: [45, 76], m: [60, 76] },
  { id: 'skydiving', text: 'Skydiving', emoji: '🪂', c: 'daredevil', d: [55, 66], m: [84, 72] },
  { id: 'bungee', text: 'Bungee Jumping', emoji: '🏔️', c: 'daredevil', d: [63, 82], m: [76, 88] },
]

const CONSTELLATIONS = [
  { id: 'wanderer', name: 'The Wanderer', emoji: '🥾', d: [12, 88], m: [6, 56], lines: [['hiking', 'walks'], ['walks', 'stargazing'], ['walks', 'photo'], ['photo', 'travel']] },
  { id: 'teacup', name: 'The Teacup', emoji: '🍵', d: [23, 24], m: [68, 37], lines: [['matcha', 'cafes'], ['cafes', 'reading'], ['reading', 'matcha']] },
  { id: 'micdrop', name: 'The Mic Drop', emoji: '🎤', d: [70, 13], m: [57, 52], lines: [['concerts', 'karaoke'], ['karaoke', 'arcade'], ['arcade', 'concerts']] },
  { id: 'glowup', name: 'The Glow-Up', emoji: '💅', d: [87, 78], m: [6, 94], lines: [['embroidery', 'jewelry'], ['embroidery', 'perfume'], ['perfume', 'skincare'], ['skincare', 'embroidery']] },
  { id: 'daredevil', name: 'The Daredevil', emoji: '🪂', d: [45, 90], m: [58, 95], lines: [['coasters', 'skydiving'], ['skydiving', 'bungee']] },
]

const byId = Object.fromEntries(STARS.map((s) => [s.id, s]))
const constById = Object.fromEntries(CONSTELLATIONS.map((c) => [c.id, c]))

// Faint background star dust, placed with a fixed seed so it never jumps around
const DUST = (() => {
  let seed = 7
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  return Array.from({ length: 70 }, () => ({
    x: rand() * 100,
    y: rand() * 92,
    size: rand() < 0.85 ? 1.5 : 2.5,
    delay: rand() * 4,
  }))
})()

const useMedia = (query) => {
  const get = () => typeof window !== 'undefined' && window.matchMedia(query).matches
  const [matches, setMatches] = useState(get)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatches(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])
  return matches
}

// Mini night sky, used as the "GIF" for the Stargazing star
const NightSky = () => (
  <div className="night-sky" role="img" aria-label="Night sky full of twinkling stars">
    <span className="sky-stars sky-stars-1" />
    <span className="sky-stars sky-stars-2" />
    <span className="sky-moon">🌙</span>
    <span className="sky-shooting" />
    <span className="sky-hill" />
  </div>
)

// A slice of tiramisu, built out of layers
const TiramisuSlice = () => (
  <div className="tiramisu" role="img" aria-label="A slice of tiramisu">
    <span className="tira-sparkle tira-sparkle-1">✦</span>
    <span className="tira-sparkle tira-sparkle-2">✧</span>
    <div className="tira-slice">
      <span className="tira-layer tira-cocoa" />
      <span className="tira-layer tira-cream" />
      <span className="tira-layer tira-sponge" />
      <span className="tira-layer tira-cream" />
      <span className="tira-layer tira-sponge" />
    </div>
    <span className="tira-plate" />
  </div>
)

// A little stack of postcards, used as the "GIF" for the Traveling star
const PostcardStack = () => (
  <div className="postcard-stack" aria-hidden="true">
    {travels.slice(0, 3).map((t, i) => (
      <span key={t.city} className={`mini-postcard mini-postcard-${i}`}>
        <b>{t.emoji}</b>
        <i>{t.city}</i>
      </span>
    ))}
    <span className="mini-plane">✈️</span>
  </div>
)

const StarCard = ({ star, docked, pos, onStep, onClose, onOpenJournal, hoverProps }) => {
  const constellation = star.c && constById[star.c]
  const index = STARS.indexOf(star)
  const flipX = pos[0] > 58
  const flipY = pos[1] > 52
  const style = docked ? undefined : { left: `${pos[0]}%`, top: `${pos[1]}%` }
  const classes = [
    'star-card',
    star.north ? 'star-card-north' : '',
    docked ? 'docked' : 'floating',
    !docked && flipX ? 'flip-x' : '',
    !docked && flipY ? 'flip-y' : '',
  ].join(' ')

  return (
    <div className={classes} style={style} {...hoverProps}>
      {star.north ? (
        <div className="wanted">
          <TiramisuSlice />
          <div className="wanted-text">
            <p className="wanted-stamp">🚨 Wanted 🚨</p>
            <h4 className="wanted-title">good tiramisu spots</h4>
            <p className="wanted-body">
              Tiramisu is my North Star and my number one hobby (yes, eating it counts). If you
              know a good tiramisu spot, you need to let me know <strong>ASAP</strong>.
            </p>
            <p className="wanted-reward">reward: eternal gratitude ♡</p>
            <a className="wanted-btn" href={TIRAMISU_MAIL}>
              🍰 drop me a spot
            </a>
          </div>
        </div>
      ) : (
        <>
          <div className="star-card-media">
            {star.id === 'stargazing' ? (
              <NightSky />
            ) : star.id === 'travel' ? (
              <PostcardStack />
            ) : (
              <img src={GIFS[star.text]} alt={star.text} loading="lazy" />
            )}
          </div>
          <p className="star-card-title">
            <span aria-hidden="true">{star.emoji}</span> {star.text}
          </p>
          <p className="star-card-sub">
            a star in <strong>{constellation.name}</strong> {constellation.emoji}
          </p>
          {star.id === 'travel' && (
            <button type="button" className="journal-open-btn" onClick={onOpenJournal}>
              ✈️ open my travel journal
              <span>{TIMELINE_CITY_COUNT} cities & counting</span>
            </button>
          )}
        </>
      )}
      <div className="star-card-nav">
        <button type="button" onClick={() => onStep(-1)} aria-label="Previous star">
          ‹
        </button>
        <span>
          {index + 1} / {STARS.length}
        </span>
        <button type="button" onClick={() => onStep(1)} aria-label="Next star">
          ›
        </button>
        {!docked && (
          <button type="button" className="star-card-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        )}
      </div>
    </div>
  )
}

const HobbiesGallery = () => {
  // Phones get a tall sky; anything without a mouse gets a card docked under the sky
  const narrow = useMedia('(max-width: 640px)')
  const touch = useMedia('(hover: none)')
  const docked = narrow || touch
  const layout = narrow ? 'm' : 'd'

  const [pinned, setPinned] = useState(docked ? 'tiramisu' : null)
  const [hovered, setHovered] = useState(null)
  const [journalOpen, setJournalOpen] = useState(false)
  const leaveTimer = useRef(null)

  useEffect(() => {
    if (docked && !pinned) setPinned('tiramisu')
  }, [docked, pinned])

  useEffect(() => () => clearTimeout(leaveTimer.current), [])

  const activeId = docked ? pinned : hovered ?? pinned
  const active = activeId && byId[activeId]
  const activeConst = active?.c

  const keep = () => clearTimeout(leaveTimer.current)
  const release = () => {
    clearTimeout(leaveTimer.current)
    leaveTimer.current = setTimeout(() => setHovered(null), 200)
  }
  const hoverProps = docked ? {} : { onMouseEnter: keep, onMouseLeave: release, onFocus: keep, onBlur: release }

  const step = (dir) => {
    const i = STARS.indexOf(active)
    setPinned(STARS[(i + dir + STARS.length) % STARS.length].id)
    setHovered(null)
  }

  const close = () => {
    setPinned(null)
    setHovered(null)
  }

  const pos = (s) => s[layout]
  const northPos = pos(byId.tiramisu)

  return (
    <div className="constellation-wrap">
      <p className="constellation-intro">
        my hobbies, mapped as a night sky ✨{' '}
        <span className="constellation-hint">
          {docked ? 'tap a star to light up its constellation' : 'hover a star to light up its constellation · click to pin it'}
        </span>
      </p>

      <div
        className={`constellation-sky ${narrow ? 'is-narrow' : ''} ${activeId ? 'has-active' : ''}`}
        onKeyDown={(e) => e.key === 'Escape' && close()}
      >
        <div className="sky-dust" aria-hidden="true">
          {DUST.map((d, i) => (
            <span
              key={i}
              style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.size, height: d.size, animationDelay: `${d.delay}s` }}
            />
          ))}
        </div>
        <span className="big-moon" aria-hidden="true">🌙</span>
        <span className="big-shooting" aria-hidden="true" />
        <span className="big-hill" aria-hidden="true" />

        <svg className="constellation-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {CONSTELLATIONS.map((c) =>
            c.lines.map(([a, b]) => (
              <line
                key={`${a}-${b}`}
                x1={pos(byId[a])[0]}
                y1={pos(byId[a])[1]}
                x2={pos(byId[b])[0]}
                y2={pos(byId[b])[1]}
                className={activeConst === c.id ? 'lit' : ''}
                vectorEffect="non-scaling-stroke"
              />
            ))
          )}
          {/* when the North Star is picked, every constellation points back to tiramisu */}
          {CONSTELLATIONS.map((c) => {
            const first = pos(byId[c.lines[0][0]])
            return (
              <line
                key={`north-${c.id}`}
                x1={northPos[0]}
                y1={northPos[1]}
                x2={first[0]}
                y2={first[1]}
                className={`north-ray ${activeId === 'tiramisu' ? 'lit' : ''}`}
                vectorEffect="non-scaling-stroke"
              />
            )
          })}
        </svg>

        {CONSTELLATIONS.map((c) => (
          <span
            key={c.id}
            className={`constellation-name ${activeConst === c.id ? 'lit' : ''}`}
            style={{ left: `${pos(c)[0]}%`, top: `${pos(c)[1]}%` }}
            aria-hidden="true"
          >
            {c.name}
          </span>
        ))}

        <span
          className="north-caption"
          style={{ left: `${northPos[0]}%`, top: `${northPos[1]}%` }}
          aria-hidden="true"
        >
          {narrow ? 'the North Star' : 'the North Star · tiramisu spots wanted ASAP'}
        </span>

        {STARS.map((s) => {
          const [x, y] = pos(s)
          const isActive = s.id === activeId
          const inConst = activeConst && s.c === activeConst
          return (
            <button
              key={s.id}
              type="button"
              className={`star ${s.north ? 'star-north' : ''} ${isActive ? 'active' : ''} ${inConst ? 'in-const' : ''}`}
              style={{ left: `${x}%`, top: `${y}%`, '--tw': `${(x * 7 + y * 3) % 30 / 10}s` }}
              aria-label={s.north ? 'Tiramisu, the North Star' : s.text}
              aria-pressed={pinned === s.id}
              onClick={() => {
                setPinned((p) => (p === s.id && !docked ? null : s.id))
                setHovered(null)
              }}
              onMouseEnter={docked ? undefined : () => { keep(); setHovered(s.id) }}
              onMouseLeave={docked ? undefined : release}
            >
              <span className="star-core" />
              <span className={`star-emoji ${x > 85 ? 'left' : ''}`} aria-hidden="true">{s.emoji}</span>
              {(isActive || inConst) && !s.north && (
                <span className={`star-label ${y > 80 ? 'above' : ''}`}>{s.text}</span>
              )}
            </button>
          )
        })}

        {active && !docked && (
          <StarCard star={active} docked={false} pos={pos(active)} onStep={step} onClose={close} onOpenJournal={() => setJournalOpen(true)} hoverProps={hoverProps} />
        )}
      </div>

      {active && docked && (
        <div aria-live="polite">
          <StarCard star={active} docked pos={pos(active)} onStep={step} onClose={close} onOpenJournal={() => setJournalOpen(true)} hoverProps={{}} />
        </div>
      )}

      <div className="constellation-chips" role="group" aria-label="Jump to a constellation">
        <button
          type="button"
          className={`const-chip north ${activeId === 'tiramisu' ? 'on' : ''}`}
          onClick={() => setPinned('tiramisu')}
        >
          🍰 North Star
        </button>
        {CONSTELLATIONS.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`const-chip ${activeConst === c.id ? 'on' : ''}`}
            onClick={() => {
              const first = c.lines[0][0]
              const members = STARS.filter((s) => s.c === c.id)
              // tapping the same constellation again hops to its next star
              const next = activeConst === c.id ? members[(members.indexOf(active) + 1) % members.length].id : first
              setPinned(next)
              setHovered(null)
            }}
          >
            {c.emoji} {c.name}
          </button>
        ))}
        <button type="button" className="const-chip journal-chip" onClick={() => setJournalOpen(true)}>
          ✈️ travel journal
        </button>
      </div>

      {journalOpen && <TravelJournal onClose={() => setJournalOpen(false)} />}
    </div>
  )
}

export default HobbiesGallery
