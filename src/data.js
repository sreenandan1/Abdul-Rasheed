// Portfolio V2 Data & Route Helpers
const ROUTE_SLUGS = ['about', 'ventures', 'companies', 'products', 'moments', 'faq', 'contact']

export function assetUrl(path) {
  if (!path || !path.startsWith('./')) return path
  if (typeof document !== 'undefined') {
    const meta = document.querySelector('meta[name="asset-prefix"]')
    const prefix = meta ? meta.getAttribute('content') : '.'
    const pathname = window.location.pathname.replace(/\/+$/, '')
    const lastSeg = pathname.split('/').filter(Boolean).pop()
    if (ROUTE_SLUGS.includes(lastSeg)) {
      const rootPath = pathname.slice(0, -lastSeg.length) || '/'
      return rootPath.replace(/\/+$/, '') + '/' + path.slice(2)
    }
    if (prefix === '..') return '../' + path.slice(2)
  }
  return path
}

export const book =
  'https://wa.me/971585544961?text=Hi%20Abdul%20Rasheed%2C%20I%27d%20like%20to%20book%20a%20meeting.'
export const phone = '+971 58 554 4961'

export const roles = [
  'Founder & CEO — WE 4 V Events',
  'Founder & CEO — Wave N Pixel',
  'Co-Founder — Kickform Sports Academy',
  'Co-Founder — Ozfero Digital Solutions'
]

export const heroVentureGroups = [
  {
    title: 'Founder & CEO',
    badge: 'Executive Leadership',
    items: [
      {
        name: 'WE 4 V Events',
        location: 'Dubai, UAE',
        sector: 'Corporate Events & Exhibitions',
        logo: './assets/logo-weav.jpg',
        url: 'https://we4vevents.com/'
      },
      {
        name: 'Wave N Pixel',
        location: 'Dubai, UAE',
        sector: 'Luxury Experiences & Production',
        logo: './assets/logo-wave.jpg',
        url: 'https://wavenpixel.com/'
      }
    ]
  },
  {
    title: 'Co-Founder',
    badge: 'Strategic Ventures',
    items: [
      {
        name: 'Kickform Sports Academy',
        location: 'Dubai, UAE',
        sector: 'Football & Athlete Development',
        logo: './assets/logo-kick.jpg',
        url: 'https://kickformuae.com/'
      },
      {
        name: 'Ozfero Digital Solutions',
        location: 'Dubai, UAE',
        sector: 'SaaS & Enterprise Software',
        logo: './assets/logo-ozfero.png',
        url: 'https://ozfero.com/'
      }
    ]
  }
]

export const statement =
  'Dubai-based entrepreneur and executive leader driving high-impact ventures across experiential events, creative production, sports development, and enterprise technology.'

export const aboutText =
  'I am Abdul Rasheed, a UAE-based entrepreneur and business leader building multi-sector enterprises across Dubai’s live events, creative media, sports, and digital technology landscapes.'

export const aboutP2 =
  'As Founder & CEO of WE 4 V Events Dubai and Wave N Pixel Dubai, I lead executive strategy, large-scale corporate exhibitions, and luxury experiential production across the UAE.'

export const aboutP3 =
  'As Co-Founder of Kickform Sports Academy Dubai and Ozfero Digital Solutions, I partner with visionary teams to elevate youth sports development and engineer scalable SaaS and business automation platforms.'

export const aboutQuote =
  'Great ventures are built at the intersection of disciplined execution, creative ambition, and partnerships that endure.'

export const aboutExtra = `${aboutP2} ${aboutP3}`

export const dossierFacts = [
  { label: 'Headquarters', value: 'Dubai, UAE', sub: '25.2048° N · 55.2708° E' },
  { label: 'Founder & CEO', value: 'WE 4 V Events & Wave N Pixel', sub: 'Events & Creative Production' },
  { label: 'Co-Founder', value: 'Kickform & Ozfero', sub: 'Sports & Digital Technology' }
]

export const associatedPartners = [
  { name: 'Ashique P K', role: 'Co-Founder & MD, Ozfero', initials: 'AP', image: './assets/hero-new.jpg' },
  { name: 'Noufal Muhammed', role: 'Associated Partner', initials: 'NM', image: './assets/partner-noufal-muhammed.jpg' },
  { name: 'Najad Abdul Salam', role: 'Associated Partner', initials: 'NA', image: './assets/partner-najad-abdul-salam.jpg' },
  { name: 'Omar Salih', role: 'Associated Partner', initials: 'OS' },
  { name: 'Saidalavi', role: 'Associated Partner', initials: 'SA' }
]

export const stats = [
  { value: '2', label: 'Founder & CEO Ventures' },
  { value: '2', label: 'Co-Founded Ventures' },
  { value: 'Dubai', label: 'UAE Headquarters' },
  { value: 'Global', label: 'Strategic Vision' }
]

export const pillars = [
  'FOUNDER & CEO',
  'LUXURY EVENTS & PRODUCTION',
  'SPORTS ACADEMY LEADERSHIP',
  'SAAS ARCHITECTURE',
  'ENTERPRISE AUTOMATION',
  'UAE & GLOBAL GROWTH'
]

export const logos = [
  { name: 'WE 4 V Events', src: './assets/logo-weav.jpg', url: 'https://we4vevents.com/' },
  { name: 'Wave N Pixel', src: './assets/logo-wave.jpg', url: 'https://wavenpixel.com/' },
  { name: 'Kickform Sports Academy', src: './assets/logo-kick.jpg', url: 'https://kickformuae.com/' },
  { name: 'Ozfero Digital Solutions', src: './assets/logo-ozfero.png', url: 'https://ozfero.com/' }
]

export const ozfero = {
  name: 'Ozfero Digital Solutions',
  url: 'https://ozfero.com/',
  place: 'Dubai, UAE',
  role: 'Co-Founder',
  badge: 'Co-Founded Technology Venture',
  tagline:
    'A Dubai-based digital solutions and SaaS engineering venture co-founded to deliver custom software, enterprise automation, and scalable consumer platforms.',
  leadership: [
    { name: 'Abdul Rasheed', role: 'Co-Founder', initials: 'AR' },
    { name: 'Ashique P K & Team', role: 'Co-Founder & Managing Director', initials: 'AP' }
  ],
  officialNote:
    'Ozfero Digital Solutions builds modern software ecosystems, workforce automation tools, and consumer mobile applications from Dubai for global markets.',
  logo: './assets/logo-ozfero.png',
  services: [
    'Custom Software & Web Development',
    'Mobile Application Development',
    'SaaS Product Development',
    'CRM & Business Management Systems',
    'HRMS',
    'Attendance & Payroll Solutions',
    'Business Automation',
    'Digital Solutions for Businesses'
  ],
  flagship:
    'Ozfero Offers. A digital deals and offers platform connecting businesses with customers and helping users discover savings and exclusive offers.'
}

export const associations = [
  {
    num: '01',
    name: 'WE 4 V Events',
    url: 'https://we4vevents.com/',
    place: 'Dubai, UAE',
    role: 'Founder & CEO',
    badge: 'Events & Exhibitions',
    logo: './assets/logo-weav.jpg',
    text: 'Founded and led as CEO in Dubai, delivering end-to-end corporate events, exhibitions, executive summits, and large-scale brand activations.',
    services: [
      'Corporate Events & Exhibitions',
      'Executive Event Strategy',
      'End-to-End Operations & Production'
    ]
  },
  {
    num: '02',
    name: 'Wave N Pixel',
    url: 'https://wavenpixel.com/',
    place: 'Dubai, UAE',
    role: 'Founder & CEO',
    badge: 'Luxury Experiences',
    logo: './assets/logo-wave.jpg',
    text: 'Founded and led as CEO in Dubai, crafting luxury private experiences, bespoke event production, and high-impact visual storytelling.',
    services: [
      'Premium Event Experiences',
      'Bespoke Production & Execution',
      'Luxury & Private Events'
    ]
  },
  {
    num: '03',
    name: 'Kickform Sports Academy',
    url: 'https://kickformuae.com/',
    place: 'Dubai, UAE',
    role: 'Co-Founder',
    badge: 'Sports & Coaching',
    logo: './assets/logo-kick.jpg',
    text: 'Co-founded in Dubai to cultivate football excellence through structured coaching programs, youth player pathways, and competitive sports initiatives.',
    services: [
      'Academy Strategy & Growth',
      'Player Development Programs',
      'Sports Events & Training'
    ]
  }
]

export const companies = associations

export const products = [
  {
    id: 'offers',
    num: '01',
    category: 'Consumer & Retail Platform',
    platforms: 'iOS · Android · Web',
    name: 'Ozfero Offers',
    icon: './assets/icon-offers.jpg',
    text: 'A digital deals and offers discovery platform developed by Ozfero Digital Solutions in the UAE. It connects businesses with customers through a centralised platform where users can discover exclusive deals, discounts, promotions, and hidden offers from local businesses.',
    highlights: ['Location-Based Deal Discovery', 'Interactive Restaurant Reels', 'Loyalty Points & QR Redemption'],
    shots: [
      ['./assets/o1.jpg', 'Offers home screen'],
      ['./assets/o2.jpg', 'Reels with a restaurant offer'],
      ['./assets/o3.jpg', 'Points and giveaways'],
      ['./assets/o4.jpg', 'Redeem with your QR']
    ]
  },
  {
    id: 'attendance',
    num: '02',
    category: 'Enterprise Workforce SaaS',
    platforms: 'iOS · Android · Web',
    name: 'Attendance & Payroll Application',
    icon: './assets/icon-att.jpg',
    text: 'A smart workforce management solution by Ozfero Digital Solutions, designed to simplify employee attendance, workforce monitoring, and payroll management for businesses.',
    highlights: ['Automated Payroll Cycles', 'Real-Time Staff Roster', 'Smart Attendance Calendar'],
    shots: [
      ['./assets/a1.jpg', 'Company settings'],
      ['./assets/a2.jpg', 'Staff dashboard'],
      ['./assets/a3.jpg', 'Add new staff'],
      ['./assets/a4.jpg', 'Attendance calendar']
    ]
  }
]

export const moments = [
  {
    src: './assets/moment-team.jpg',
    tag: 'Team Ozfero',
    title: 'Dubai Run on Sheikh Zayed Road',
    subtitle: "Leading the Ozfero Digital Solutions team across Dubai's iconic skyline",
    alt: 'Ozfero team in branded sports jerseys on Sheikh Zayed Road Dubai',
    featured: true
  },
  {
    src: './assets/pod.jpg',
    tag: 'Studio & Voice',
    title: 'Podcast & Entrepreneurship Dialogue',
    subtitle: 'Conversations on technology innovation, leadership, and global business growth',
    alt: 'Studio podcast interview on entrepreneurship and technology'
  },
  {
    src: './assets/fair1.jpg',
    tag: 'Global Expos',
    title: 'International Tech Exhibition',
    subtitle: 'Engaging with global partners, clients, and industry pioneers at trade fairs',
    alt: 'Business discussions at an international exhibition booth'
  },
  {
    src: './assets/moment-run.jpg',
    tag: 'Community',
    title: 'Dubai Fitness Challenge',
    subtitle: "Representing Ozfero Digital Solutions with pride at Dubai's flagship fitness event",
    alt: 'Ozfero Puma jersey at Dubai Fitness Challenge with Dubai skyline in the background'
  }
]

export const faqs = [
  {
    q: 'Who is Abdul Rasheed?',
    a: 'Abdul Rasheed is a Dubai-based entrepreneur and executive leader serving as Founder & CEO of WE 4 V Events Dubai and Wave N Pixel Dubai, and Co-Founder of Kickform Sports Academy Dubai and Ozfero Digital Solutions.'
  },
  {
    q: 'What ventures does Abdul Rasheed lead as Founder & CEO?',
    a: 'He is the Founder & CEO of WE 4 V Events (corporate events, exhibitions, and brand activations in Dubai) and Wave N Pixel (luxury experiences and creative event production in Dubai).'
  },
  {
    q: 'Which companies has Abdul Rasheed co-founded?',
    a: 'He is Co-Founder of Kickform Sports Academy in Dubai (football coaching and player development) and Ozfero Digital Solutions (custom software, SaaS products, HRMS, attendance & payroll systems, and mobile platforms).'
  },
  {
    q: 'What are the flagship digital products by Ozfero Digital Solutions?',
    a: "Ozfero's flagship products include Ozfero Offers (a digital deals and hidden offers discovery platform in the UAE) and the Ozfero Attendance & Payroll Application (an enterprise workforce and payroll SaaS platform)."
  },
  {
    q: 'How can I book a meeting or collaborate with Abdul Rasheed?',
    a: 'You can book a meeting directly via WhatsApp using the Book a Meeting button or call +971 58 554 4961 for corporate events, luxury production, sports partnerships, or technology projects.'
  }
]

export const chapters = [
  { id: 'top', num: '01', label: 'Intro', route: './' },
  { id: 'about', num: '02', label: 'Identity', route: './about/' },
  { id: 'companies', num: '03', label: 'Ventures', route: './ventures/' },
  { id: 'products', num: '04', label: 'Products', route: './products/' },
  { id: 'moments', num: '05', label: 'Moments', route: './moments/' },
  { id: 'faq', num: '06', label: 'FAQ', route: './faq/' },
  { id: 'contact', num: '07', label: 'Connect', route: './contact/' }
]
