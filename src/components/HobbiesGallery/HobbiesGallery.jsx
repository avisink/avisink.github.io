import './HobbiesGallery.css'

const TIRAMISU_MAIL =
  'mailto:ayomidevanessa@gmail.com?subject=' +
  encodeURIComponent('Tiramisu spot for you 🍰') +
  '&body=' +
  encodeURIComponent('Hi Ayo! You NEED to try the tiramisu at: ')

// Stargazing comes first and gets a drawn night sky instead of a GIF
const hobbies = [
  { text: 'Stargazing', emoji: '🔭', sky: true },
  { text: 'Hiking', emoji: '🥾', image: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNzRzNGpwZHBhamJtOWMzcXFoOWQ2ZGl3bWdiYTdtMmk4YWI3OGpkcyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3oxRmGNqKwCzJ0AwPC/giphy.gif' },
  { text: 'Taking Walks', emoji: '🚶‍♀️', image: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3Y3VyZGEycHZheHFteW9iOWo2aHFvYXFnbjNkeDhzcWN4NzgzOThldSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/os35W3MqeIoRVNMhL9/giphy.gif' },
  { text: 'Matcha & Boba Adventures', emoji: '🧋', image: 'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZm92ZW9haGI2aXR1Y2UwMmhvajNlcmU2bjdqcjU2ZThtZjI4OGxlMCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/mBmtzfK6Iwyv4ZUaIY/giphy.gif' },
  { text: 'Exploring Cafes', emoji: '☕', image: 'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExbG1ocjVnYmN0NzMzY2FmODRtNDJ6a2lzMWI3MjFhdGI2Zmx2dnFpaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/M4ecx9P2jI4tq/giphy.gif' },
  { text: 'Photography', emoji: '📸', image: 'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExcmR6czVuc2ZrbGJiczI2eXRpa2M1OWxmc3BvYXpwdGZwM2hqbXo4NCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xhX1qFxqmDNHG/giphy.gif' },
  { text: 'Reading', emoji: '📚', image: 'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExYTAwZ2xuc3p4bHl4aGRuczZzZDFoOXBobGk0dHc1emUwanZqYmc1ayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/BwStBxZnY7wkr8xltb/giphy.gif' },
  { text: 'Concerts & Live Music', emoji: '🎵', image: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NXpibWRybHpscGk2a3hndTlzc3hkNzVia3lod3V2MTN2MGM5dmIybCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/e9CiQSgEeoOQHWc3Lc/giphy.gif' },
  { text: 'Karaoke', emoji: '🎤', image: 'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHpmZjFlN296NXN6dmRnMTk1czY0YjZhNWZ6ZDF6bXBiOHFycnZ1YyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/143qWPF33HtSTK/giphy.gif' },
  { text: 'Embroidery & Sewing', emoji: '🧵', image: 'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExbWY2ZnRxeWJidXBwYnN4andyMTExZmxma3NvNTZhaG0xc3gwczZsciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ine8PGgmMa3iYGEstv/giphy.gif' },
  { text: 'Jewelry', emoji: '💎', image: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnluaGFxcjl0amIyd2FvZmF3ZHU4aXVkdWNydmY5NnczcGJoczE4ayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/ojgdxoHHinrAk/giphy.gif' },
  { text: 'Perfumes & Scents', emoji: '🌸', image: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNzZoY2t3dXpseWpvZXc1bnYyem5tZzdxZTl2aDlvMDVyMTlsdDAyMSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/FAWjcnH16E276/giphy.gif' },
  { text: 'Skincare', emoji: '✨', image: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeXdhZ3M2d2MzdXk5YXU3M2hldXhpY3Vhc28xem9hODd5b3dlN2g4YiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/xUA7bhMcvSkSoJDsis/giphy.gif' },
  { text: 'Arcade', emoji: '🎮', image: 'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZmprOG5kMmFocmhlYnJlMG45bW10ZmpmcGxndnZ5M3NhaGJzNjg5MSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/vtN0pqbjNojx6/giphy.gif' },
  { text: 'Rollercoasters', emoji: '🎢', image: 'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExcTA4dzZ4c2R0bHI2d2h2MHFmMGh6bmFrMnU4OW9zczZkMWY0ejU2NSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/V8PO3o4IIPgCiIMnme/giphy.gif' },
  { text: 'Skydiving', emoji: '🪂', image: 'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZzhpZmNhNWkxMDl4dWZ0M2tlanMwYmx1YjNxbTI1M2o0N3BkcHdvOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Aa194ry9GKAppGCLE5/giphy.gif' },
  { text: 'Bungee Jumping', emoji: '🏔️', image: 'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExMHI4cno3NzllOWxqaTl3dWo0cTQ1bzJ1ZGJxNmgxbnk5ZjQzNG8zeCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/126zLyY8WlTNIY/giphy.gif' },
]

// Little hand-drawn night sky with twinkling stars and a shooting star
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
    <span className="tira-sparkle tira-sparkle-3">✦</span>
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

const HobbiesGallery = () => (
  <div className="hobbies-scrapbook">
    <div className="tiramisu-poster">
      <span className="poster-tape poster-tape-left" aria-hidden="true" />
      <span className="poster-tape poster-tape-right" aria-hidden="true" />
      <TiramisuSlice />
      <div className="poster-text">
        <p className="poster-stamp">🚨 Wanted 🚨</p>
        <h3 className="poster-title">good tiramisu spots</h3>
        <p className="poster-body">
          Tiramisu is my number one hobby (yes, eating it counts). If you know a good tiramisu
          spot, you need to let me know <strong>ASAP</strong>.
        </p>
        <p className="poster-reward">reward: eternal gratitude ♡</p>
        <a className="poster-btn" href={TIRAMISU_MAIL}>
          🍰 drop me a spot
        </a>
      </div>
    </div>

    <div className="polaroid-board">
      {hobbies.map((hobby, index) => (
        <figure key={hobby.text} className="polaroid" style={{ '--i': index }}>
          <div className="polaroid-photo">
            {hobby.sky ? <NightSky /> : <img src={hobby.image} alt={hobby.text} loading="lazy" />}
          </div>
          <figcaption className="polaroid-caption">
            <span className="polaroid-emoji" aria-hidden="true">{hobby.emoji}</span>
            {hobby.text}
          </figcaption>
        </figure>
      ))}
    </div>
  </div>
)

export default HobbiesGallery
