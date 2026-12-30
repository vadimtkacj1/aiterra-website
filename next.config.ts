import type { NextConfig } from 'next'

const legacyV2Paths: string[] = [
  '/services',
  '/services/:slug',
  '/about',
  '/contact',
  '/blog',
  '/blog/:slug',
  '/projects',
  '/projects/:slug',
  '/privacy-policy',
  '/terms-of-use',
  '/accessibility-statement',
]

const retiredServiceSlugs: { from: string; to: string }[] = [
  { from: '/services/adv', to: '/services/marketing' },
  { from: '/services/custom', to: '/services/development' },
]

const retiredToolSlugs: string[] = [
  'payment-demand-letter',
  'rental-contract-generator',
  'nda-generator',
  'photo-consent-form',
  'privacy-policy-generator',
  'cookie-policy-generator',
  'website-terms-generator',
  'accessibility-statement-generator',
  'ai-policy-generator',
  'amendment-13-website-checklist',
  'privacy-officer-database-quiz',
  'cancel-transaction-checker',
]

const offTopicToolSlugs: string[] = [
  'qr-code-generator',
  'keyboard-language-fix',
  'bingo-card-generator',
  'printable-sudoku',
  'multiplication-table',
  'math-worksheet-generator',
  'area-volume-calculator',
  'ac-size-calculator',
  'bbq-meat-calculator',
  'child-allowance-calculator-2026',
  'holidays',
  'hebrew-calendar-2027',
  'gematria-calculator',
  'word-search-maker',
  'fridge-storage-times',
  'shoe-size-chart',
  'death-notice-generator',
  'flight-time-from-israel',
  'time-difference-israel',
  'hebrew-name-to-english',
  'random-wheel-picker',
  'idf-ranks-chart',
  'cooking-times-chart',
  'english-address-generator',
  'gpa-calculator',
  'roman-numerals-converter',
  'wedding-invitation-text',
  'wedding-gift-amount',
  'travel-packing-checklist',
  'paint-quantity-calculator',
  'ring-size-converter',
  'party-alcohol-calculator',
  'hebrew-acronyms',
  'baking-converter',
  'secret-code-maker',
  'a4-size-converter',
  'bed-mattress-size-chart',
  'fractions-calculator',
  'chinese-zodiac-finder',
  'car-warning-lights-guide',
  'dog-name-generator',
  'hebrew-rhyme-finder',
  'online-metronome',
  'wedding-blessing-generator',
  'bar-mitzvah-blessing-generator',
  'birthday-blessing-generator',
  'electricity-cost-calculator',
  'international-dialing-codes',
  'police-ranks-chart',
  'vehicle-lookup',
  'disabled-parking-tag-check',
  'contractor-registry-check',
  'broker-license-check',
  'unit-converter',
  'clothing-size-chart',
  'hebrew-words-in-english',
  'psychometric-weighted-score',
  'family-event-games',
  'family-quiz',
  'hosting-food-calculator',
  'sleep-cycle-calculator',
  'pregnancy-due-date-calculator',
  'bmi-calculator',
  'calorie-calculator',
  'protein-calculator',
  'water-intake-calculator',
  'heart-rate-zones-calculator',
  'body-fat-calculator',
]

const offTopicToolGroups: string[] = [
  'convert',
  'holidays',
  'idf-ranks',
  'international-dialing-codes',
  'name-in-english',
  'nutrients',
  'rhymes',
  'time-in',
]

const offTopicEnglishToolSlugs: string[] = [
  'idf-ranks-chart',
  'hebrew-name-to-english',
  'gematria-calculator',
  'time-difference-israel',
  'flight-time-from-israel',
  'broker-license-check',
  'vehicle-lookup',
  'disabled-parking-tag-check',
  'hebrew-calendar-2027',
]

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 90],
    minimumCacheTTL: 2592000,
  },
  async headers() {
    return [
      {
        source: '/models/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ]
  },
  async redirects() {
    return [
      ...retiredServiceSlugs.map(({ from, to }) => ({
        source: from,
        destination: to,
        permanent: true,
      })),
      ...[...retiredToolSlugs, ...offTopicToolSlugs].map((slug) => ({
        source: `/tools/${slug}`,
        destination: '/tools',
        permanent: true,
      })),
      ...offTopicToolGroups.map((group) => ({
        source: `/tools/${group}/:path*`,
        destination: '/tools',
        permanent: true,
      })),
      ...offTopicEnglishToolSlugs.map((slug) => ({
        source: `/en/tools/${slug}`,
        destination: '/en/tools',
        permanent: true,
      })),
      ...['legal', 'home', 'health'].map((topic) => ({
        source: `/tools/topic/${topic}`,
        destination: '/tools',
        permanent: true,
      })),
      { source: '/cars/:path*', destination: '/blog', permanent: true },
      { source: '/blog/leasing-vs-private-car-mileage', destination: '/blog', permanent: true },
      { source: '/packages', destination: '/services', permanent: true },
      { source: '/insights', destination: '/blog', permanent: true },
      { source: '/insights/:path*', destination: '/blog', permanent: true },
      { source: '/blog/nextjs-vs-wordpress', destination: '/blog/wordpress-vs-custom-code', permanent: true },
      { source: '/blog/why-website-speed-matters', destination: '/blog/website-performance-2026', permanent: true },
      { source: '/landings/ecomerce', destination: '/lp/ecomerce', permanent: true },
      { source: '/portfolio', destination: '/projects', permanent: true },
      { source: '/portfolio/:slug', destination: '/projects/:slug', permanent: true },
      { source: '/v2', destination: '/', permanent: true },
      ...legacyV2Paths.map((path) => ({
        source: `/v2${path}`,
        destination: path,
        permanent: true,
      })),
    ]
  },
}

export default nextConfig
