// Portfolio V2 Data & Route Helpers
const ROUTE_SLUGS = ['about', 'ventures', 'companies', 'products', 'services', 'moments', 'faq', 'contact']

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
  'https://wa.me/971585933958?text=Hi%20Abdul%20Rasheed%2C%20I%27d%20like%20to%20book%20a%20meeting.'
export const phone = '+971 58 593 3958'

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
  'I lead event, creative production, sports, and technology ventures in Dubai, with a focus on thoughtful planning and experiences that leave a lasting impression.'

export const aboutText =
  'With over six years of leadership experience in event and project management, I lead WE4V Events and Wave N Pixel Events in Dubai, UAE.'

export const aboutP2 =
  'WE4V Events LLC manages and produces live events, conferences, exhibitions, and experiential marketing campaigns. Our in-house capabilities include audio, video, ambience and lighting, rigging and trussing, streaming and recording, registration, and access control.'

export const aboutP3 =
  'Wave N Pixel Events Management creates immersive experiences that connect with audiences and elevate brands. With more than ten years of company experience, the team brings creativity, precision, and client-focused service to corporate, private, and cultural events.'

export const aboutQuote =
  'Every event should bring a client’s vision to life through thoughtful planning, excellent execution, and memorable experiences.'

export const aboutExtra = `${aboutP2} ${aboutP3}`

export const dossierFacts = [
  { label: 'Headquarters', value: 'Dubai, UAE', sub: '25.2048° N · 55.2708° E' },
  { label: 'Founder & CEO', value: 'WE4V Events LLC & Wave N Pixel Events Management', sub: 'Events & Creative Production' },
  { label: 'Co-Founder', value: 'Kickform & Ozfero', sub: 'Sports & Digital Technology' }
]

export const associatedPartners = [
  { name: 'Ashique P K', role: 'Associated Partner', initials: 'AP', image: './assets/hero-new.jpg' },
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
  { name: 'WE4V Events LLC', src: './assets/logo-weav.jpg', url: 'https://we4vevents.com/' },
  { name: 'Wave N Pixel Events Management', src: './assets/logo-wave.jpg', url: 'https://wavenpixel.com/' },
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
    'Attendance & Payroll Application. A workforce management solution for employee attendance, staff monitoring, and payroll.'
}

export const associations = [
  {
    num: '01',
    name: 'WE4V Events LLC',
    url: 'https://we4vevents.com/',
    place: 'Dubai, UAE',
    role: 'Founder & CEO',
    badge: 'Event Management & Production',
    logo: './assets/logo-weav.jpg',
    text: 'A Dubai-based event management and production company delivering live events, conferences, exhibitions, experiential marketing, and spatial design.',
    services: [
      'Live Events, Conferences & Exhibitions',
      'Experiential Marketing & Spatial Design',
      'Audio, Video, Ambience & Lighting',
      'Rigging, Streaming & Event Technology'
    ]
  },
  {
    num: '02',
    name: 'Wave N Pixel Events Management',
    url: 'https://wavenpixel.com/',
    place: 'Dubai, UAE',
    role: 'Founder & CEO',
    badge: 'Creative Event Experiences',
    logo: './assets/logo-wave.jpg',
    text: 'A premier Dubai event management company with more than ten years of experience, focused on creativity, precision, and client service. The team creates immersive events that resonate with audiences and elevate brands.',
    services: [
      'Corporate & Brand Experiences',
      'Creative Event Planning',
      'Production & Event Execution',
      'Private & Immersive Events'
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

export const eventMoments = [
  {
    src: './assets/event-moment-01.jpg',
    alt: 'Conference stage and gala banquet setup',
    category: 'Gala Night',
    title: 'A grand stage for a landmark gathering'
  },
  {
    src: './assets/event-moment-02.jpg',
    alt: 'Awards event production and conference setup',
    category: 'Live Production',
    title: 'Precision behind every live moment'
  },
  {
    src: './assets/event-moment-03.jpg',
    alt: 'Corporate conference with colorful stage lighting',
    category: 'Corporate Events',
    title: 'A room made for big conversations'
  },
  {
    src: './assets/event-moment-04.jpg',
    alt: 'BNI East Dubai event on a red-lit stage',
    category: 'Conferences',
    title: 'Ideas take the spotlight'
  },
  {
    src: './assets/event-moment-05.jpg',
    alt: 'BNI East Dubai conference stage and audience',
    category: 'Live Shows',
    title: 'An audience, fully immersed'
  },
  {
    src: './assets/event-moment-06.jpg',
    alt: 'Awards ceremony stage with large event screens',
    category: 'Awards',
    title: 'Celebrating excellence on stage'
  },
  {
    src: './assets/event-moment-07.jpg',
    alt: 'Gala event with dramatic stage lighting',
    category: 'Gala Night',
    title: 'A night designed to shine'
  },
  {
    src: './assets/event-moment-08.jpg',
    alt: 'Banquet hall prepared for a live event',
    category: 'Event Production',
    title: 'Every detail, ready for the room'
  },
  {
    src: './assets/event-moment-09.jpg',
    alt: 'Conference hall illuminated with event lighting',
    category: 'Conferences',
    title: 'Lighting that sets the atmosphere'
  },
  {
    src: './assets/event-moment-10.jpg',
    alt: 'Large conference venue with blue stage lighting',
    category: 'Exhibitions',
    title: 'A bold space for ideas to connect'
  },
  {
    src: './assets/event-moment-11.jpg',
    alt: 'Outdoor evening event with stage and lounge seating',
    category: 'Outdoor Experiences',
    title: 'Open-air evenings, beautifully staged'
  },
  {
    src: './assets/event-moment-12.jpg',
    alt: 'Conference auditorium arranged for a presentation',
    category: 'Live Shows',
    title: 'A signature setting for every story'
  },
]

export const moments = [
  {
    src: './assets/moment-ashique-square-4096.jpg',
    alt: 'Ashique P K speaking at an event'
  },
  {
    src: './assets/moment-ashique-square-4096-2.jpg',
    alt: 'Ashique P K speaking into a microphone at an event'
  },
  {
    src: './assets/moment-ashique-square-4096-3.jpg',
    alt: 'Ashique P K speaking on a blue-lit stage'
  },
  {
    src: './assets/moment-ashique-square-4096-5.jpg',
    alt: 'Ashique P K presenting to an audience'
  },
  {
    src: './assets/moment-ashique-square-4096-4.jpg',
    alt: 'Ashique P K at the Our Journey, Our Vision event'
  },
  {
    src: './assets/moment-DSC06151.jpg',
    alt: 'Ashique P K speaking on a blue-lit stage'
  },
  {
    src: './assets/moment-DSC05835.jpg',
    alt: 'Ashique P K holding a microphone at an event'
  },
  {
    src: './assets/moment-DSC05834.jpg',
    alt: 'Ashique P K presenting to an audience'
  },
  {
    src: './assets/moment-DSC05797.jpg',
    alt: 'Ashique P K presenting on stage at a staff meeting'
  },
  {
    src: './assets/moment-DSC05787.jpg',
    alt: 'Ashique P K speaking at the Our Journey, Our Vision event'
  }
]

export const chapters = [
  { id: 'top', num: '01', label: 'Intro', route: './' },
  { id: 'about', num: '02', label: 'Identity', route: './about/' },
  { id: 'companies', num: '03', label: 'Ventures', route: './ventures/' },
  { id: 'services', num: '04', label: 'Services', route: './services/' },
  { id: 'moments', num: '05', label: 'Moments', route: './moments/' },
  { id: 'contact', num: '06', label: 'Connect', route: './contact/' }
]
