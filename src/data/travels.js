// ✈️ Ayo's travel journal
//
// HOW TO ADD A CITY
// 1. Put photos in public/travel/<city-slug>/ (jpg or webp, ideally under ~400 KB each).
// 2. Add an entry below. `photos` are paths starting with /travel/...
// 3. `rank`: 1 = favorite city ever. Leave it out (or null) if it's not ranked yet.
// 4. `tiramisu`: 0-5 slices, how good the tiramisu situation was 🍰 (optional).
//
// Example:
// {
//   city: 'Paris',
//   country: 'France',
//   flag: '🇫🇷',
//   emoji: '🥐',
//   when: 'Summer 2027',
//   note: 'ate my weight in croissants',
//   rank: 1,
//   tiramisu: 5,
//   photos: ['/travel/paris/1.jpg', '/travel/paris/2.jpg'],
// },

export const travels = [
  {
    city: 'Austin',
    country: 'Texas, USA',
    flag: '🇺🇸',
    emoji: '🤠',
    when: '2023 – now',
    note: 'home base for college 💜',
    photos: [],
  },
  {
    city: 'San Francisco',
    country: 'California, USA',
    flag: '🇺🇸',
    emoji: '🌉',
    when: 'Summer 2025',
    note: 'Futureforce Tech Launchpad summer',
    photos: [],
  },
  {
    city: 'Anaheim',
    country: 'California, USA',
    flag: '🇺🇸',
    emoji: '🤖',
    when: '2024',
    note: 'ASABE robotics competition',
    photos: [],
  },
  {
    city: 'Jos',
    country: 'Plateau, Nigeria',
    flag: '🇳🇬',
    emoji: '⛰️',
    when: '2022',
    note: 'volunteered with ACETS Nigeria',
    photos: [],
  },
]
