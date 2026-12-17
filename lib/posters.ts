export const categories = [
  'Movies',
  'Flowers',
  'Greek Gods',
  'Abstract',
  'Sport',
  'Editorial',
  'Album Cover',
] as const

export type Category = (typeof categories)[number]

export interface Poster {
  id: number
  title: string
  subtitle: string
  category: Category
  src: string
}

const tool = 'Adobe Photoshop · 2026'

export const posters: Poster[] = [
  // Movies
  { id: 1, title: 'The Shining', subtitle: tool, category: 'Movies', src: '/creatives/poster-2.png' },
  { id: 2, title: 'Oldboy', subtitle: tool, category: 'Movies', src: '/creatives/poster-3.png' },
  { id: 3, title: 'The Green Mile', subtitle: tool, category: 'Movies', src: '/creatives/poster-18.png' },
  { id: 18, title: 'War 1914', subtitle: tool, category: 'Movies', src: '/creatives/poster-4.png' },
  { id: 27, title: 'Pulp Fiction', subtitle: tool, category: 'Movies', src: '/creatives/poster-28.png' },


  // Flowers
  { id: 4, title: 'Blossoms', subtitle: tool, category: 'Flowers', src: '/creatives/poster-6.png' },
  { id: 5, title: 'Daffodil', subtitle: tool, category: 'Flowers', src: '/creatives/poster-7.png' },
  { id: 6, title: 'Clematis', subtitle: tool, category: 'Flowers', src: '/creatives/poster-8.png' },
  { id: 7, title: 'Lotus', subtitle: tool, category: 'Flowers', src: '/creatives/poster-19.png' },

  // Greek Gods
  { id: 8, title: 'Zeus', subtitle: tool, category: 'Greek Gods', src: '/creatives/poster-11.png' },
  { id: 9, title: 'Poseidon', subtitle: tool, category: 'Greek Gods', src: '/creatives/poster-12.png' },
  { id: 10, title: 'Hades', subtitle: tool, category: 'Greek Gods', src: '/creatives/poster-17.png' },

  // Abstract
  { id: 11, title: 'Hexagons', subtitle: tool, category: 'Abstract', src: '/creatives/poster-15.png' },
  { id: 12, title: 'Repeated', subtitle: tool, category: 'Abstract', src: '/creatives/poster-16.png' },
  { id: 13, title: 'Gradient Bars', subtitle: tool, category: 'Abstract', src: '/creatives/poster-20.png' },
  { id: 14, title: 'The Grid', subtitle: tool, category: 'Abstract', src: '/creatives/poster-21.png' },

  // Sport
  { id: 15, title: 'Freezing Sport', subtitle: tool, category: 'Sport', src: '/creatives/poster-14.png' },
  { id: 16, title: 'Terrain', subtitle: tool, category: 'Sport', src: '/creatives/poster-5.png' },

  // Editorial
  { id: 17, title: 'Sacred Stone', subtitle: tool, category: 'Editorial', src: '/creatives/poster-1.png' },
  { id: 19, title: 'Heavenly', subtitle: tool, category: 'Editorial', src: '/creatives/poster-9.png' },
  { id: 20, title: 'Lighters', subtitle: tool, category: 'Editorial', src: '/creatives/poster-10.png' },
  { id: 21, title: 'Half Tone', subtitle: tool, category: 'Editorial', src: '/creatives/poster-13.png' },
  { id: 21, title: 'Tangled Currents', subtitle: tool, category: 'Editorial', src: '/creatives/poster-29.png' },

  // Album Covers
  { id: 22, title: 'Radial Album Cover', subtitle: tool, category: 'Album Cover', src: '/creatives/poster-23.png' },
  { id: 23, title: 'George Michael', subtitle: tool, category: 'Album Cover', src: '/creatives/poster-24.png' },
  { id: 24, title: 'Stars - Club Bar', subtitle: tool, category: 'Album Cover', src: '/creatives/poster-25.png' },
  { id: 25, title: 'Trap Album Cover', subtitle: tool, category: 'Album Cover', src: '/creatives/poster-26.png' },
  { id: 26, title: 'See Who You Wanna See', subtitle: tool, category: 'Album Cover', src: '/creatives/poster-27.png' },
]