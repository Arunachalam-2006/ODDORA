export const navLinks = [
  { href: '#services', label: 'Services', index: '01' },
  { href: '#work', label: 'Work', index: '02' },
  { href: '#contact', label: 'Contact', index: '03' },
]

export const services = [
  {
    number: '01',
    key: 'identity',
    icon: 'brand',
    title: 'Brand Identity & Design',
    description:
      'We shape a clear, memorable identity for your business, from logos and colors to the visual rules that keep every touchpoint consistent.',
    deliverables: ['Logo Systems', 'Visual Direction', 'Brand Guidelines'],
  },
  {
    number: '02',
    key: 'website',
    icon: 'web',
    title: 'Website Design & Development',
    description:
      'We plan, design, and build fast, accessible websites that are easy to use and help visitors take the next step.',
    deliverables: ['UI/UX Design', 'Next.js Builds', 'Performance & SEO'],
  },
  {
    number: '03',
    key: 'marketing',
    icon: 'growth',
    title: 'Digital Marketing',
    description:
      'We turn your goals into focused campaigns and useful content that reach the right audience and support sustainable growth.',
    deliverables: ['Campaign Strategy', 'Content Design', 'Conversion Review'],
  },
]

export const projects = [
  {
    id: 'morrow',
    name: 'Morrow',
    type: 'Brand identity / Digital',
    year: '2026',
    color: 'lime',
    mark: 'm',
    image: '/images/branding-project.webp',
    alt: 'Brand identity and design system shown on a large monitor',
    summary:
      'A modular brand identity and digital design system built to unify product, editorial, and launch touchpoints for a growing SaaS platform.',
    deliverables: ['Brand Strategy', 'Design System', 'Art Direction'],
    outcome: 'Unified product UI and marketing templates into one cohesive visual language.',
  },
  {
    id: 'noon',
    name: 'Noon',
    type: 'Art direction / Web',
    year: '2026',
    color: 'coral',
    mark: 'n',
    image: '/images/web-design-project.webp',
    alt: 'Website interface designs displayed in Adobe Photoshop',
    summary:
      'An editorial web experience designed for fast storytelling, balanced typography, and frictionless product exploration across desktop and mobile.',
    deliverables: ['UX Architecture', 'Web Design', 'Interactive Prototyping'],
    outcome: 'Cut key landing page bounce rates by simplifying the primary inquiry path.',
  },
  {
    id: 'forme',
    name: 'Forme',
    type: 'Strategy / Experience',
    year: '2025',
    color: 'blue',
    mark: 'f',
    image: '/images/digital-art-project.webp',
    alt: 'Colorful retro digital creative hardware setup',
    summary:
      'A playful, tactile digital product launch concept blending expressive motion direction with crisp functional clarity.',
    deliverables: ['Concept Direction', 'Motion Language', 'Launch Microsite'],
    outcome: 'Established a recognizable visual signature ahead of public beta.',
  },
  {
    id: 'serein',
    name: 'Serein',
    type: 'Brand identity / Campaign',
    year: '2025',
    color: 'violet',
    mark: 's',
    image: '/images/marketing-project.webp',
    alt: 'Creative marketing workspace with laptop and planning materials',
    summary:
      'A campaign-ready brand refresh and content toolkit empowering an independent team to ship cohesive seasonal launches with speed.',
    deliverables: ['Campaign Identity', 'Social System', 'Content Playbook'],
    outcome: 'Equipped the marketing team with reusable launch kits across four channels.',
  },
]
