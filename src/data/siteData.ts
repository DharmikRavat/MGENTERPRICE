export interface ServiceItem {
  id: string
  number: string
  title: string
  shortTitle: string
  tagline: string
  description: string
  image: string
  secondaryImage?: string
  features: string[]
  applications?: string[]
  types?: string[]
  brands?: string[]
  accent: 'red' | 'orange' | 'green'
  modelType: 'fire-alarm' | 'pa' | 'suppression' | 'cctv' | 'intruder' | 'talkback'
}

export interface ProductItem {
  id: string
  code: string
  name: string
  category: 'Hooters & Sirens' | 'Visual Alerting' | 'Detection & Control' | 'Power & Communication'
  summary: string
  image: string
  iconKey:
    | 'bell'
    | 'radio'
    | 'zap'
    | 'lightbulb'
    | 'door'
    | 'phone'
    | 'battery'
    | 'wind'
    | 'siren-sm'
    | 'siren-md'
    | 'siren-lg'
    | 'cpu'
    | 'gauge'
}

export interface ProcessStep {
  step: number
  label: string
  title: string
  subtitle: string
  description: string
  image: string
}

export interface ProjectStat {
  id: string
  value: number
  suffix: string
  label: string
  category: string
}

export const COMPANY = {
  name: 'M.G. ENTERPRISE',
  tagline: 'Fire Safety | Security | Communication Systems',
  heroHeadingLine1: 'PROTECTING LIVES.',
  heroHeadingLine2: 'SECURING THE FUTURE.',
  heroSubheading:
    'Advanced Fire Safety, Security & Communication Solutions for Every Industry.',
  aboutSummary:
    'M.G. ENTERPRISE is a professionally managed firm specialising in Fire Safety, Security, & Communication Systems.',
  aboutBody1:
    'We provide end-to-end solutions—from system design and supply to installation, testing, and maintenance—ensuring maximum safety, compliance, and reliability for residential, commercial, industrial, and institutional projects.',
  aboutBody2:
    'With a strong focus on quality products, latest technology, and prompt service, M.G. ENTERPRISE has earned the trust of clients by delivering systems that protect lives, assets, and infrastructure.',
  vision:
    'To become a trusted leader in fire safety and security solutions, delivering innovative, reliable, and compliant systems that safeguard people and property across all sectors.',
  mission: [
    'Provide high-quality fire and security systems using advanced technology.',
    'Ensure maximum safety, accuracy, and system reliability.',
    'Deliver timely installation and responsive after-sales service.',
    'Continuously upgrade skills and solutions as per industry standards.',
  ],
  phones: [
    { display: '+91 90333 30414', href: 'tel:+919033330414', wa: '919033330414' },
    { display: '+91 88660 80414', href: 'tel:+918866080414', wa: '918866080414' },
  ],
  whatsapp: {
    number: '919033330414',
    display: '+91 90333 30414',
  },
  email: 'mgenterprise185@gmail.com',
  addressLines: [
    'Ground Floor, Pragati Building,',
    'Near Blue Dart,',
    'Jamnagar Road, Rajkot, Gujarat, India.',
  ],
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Pragati+Building+Near+Blue+Dart+Jamnagar+Road+Rajkot+Gujarat+India',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Pragati%20Building%20Jamnagar%20Road%20Rajkot%20Gujarat%20India&t=&z=14&ie=UTF8&iwloc=&output=embed',
  coverageTitle: 'YOUR TRUST. OUR RESPONSIBILITY.',
  coverageCities: 'Projects completed in 31+ cities across Gujarat.',
  coverageRegion: 'Services available throughout Saurashtra and Kutch.',
  copyright: '© 2026 M.G. ENTERPRISE. All Rights Reserved.',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Projects', href: '#projects' },
  { label: 'Our Process', href: '#process' },
  { label: 'Contact Us', href: '#contact' },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'fire-alarm',
    number: '01',
    title: 'FIRE ALARM SYSTEM',
    shortTitle: 'Fire Alarm',
    tagline: 'Rapid Detection & 24/7 Reliability',
    description:
      'Advanced fire alarm systems engineered for rapid detection and 24/7 reliability. Our intelligent sensors deliver early warning and seamless protection for industrial, commercial, residential, and institutional facilities.',
    image: '/assets/equipment/fire-alarm-panels.png',
    secondaryImage: '/assets/equipment/fire-alarm-diagram.png',
    features: [
      'Smoke detectors',
      'Heat detectors',
      'Fire alarm control panels',
      'Manual call points',
      'Hooters and sounders',
    ],
    brands: [
      'Honeywell',
      'Morley IAS',
      'Ravel',
      'GST',
      'Dahua',
      'Eaton Cooper',
      'Notifier',
      'Apollo',
      'System Sensor',
      'Agni',
      'ASES Security',
      'Edwards',
      'Simplex',
    ],
    accent: 'red',
    modelType: 'fire-alarm',
  },
  {
    id: 'pa-system',
    number: '02',
    title: 'PA (PUBLIC ADDRESSING SYSTEM)',
    shortTitle: 'PA System',
    tagline: 'Clear Emergency & Operational Audio',
    description:
      'Clear communication during routine announcements and emergency situations, with zonal and centralised control options engineered to integrate cleanly with fire alarm systems.',
    image: '/assets/equipment/pa-system.png',
    features: [
      'Emergency evacuation announcements',
      'Daily operational announcements',
      'Crowd management',
      'Crystal-clear audio',
      'Zonal and centralised control',
      'Fire alarm integration',
    ],
    applications: ['Factories', 'Malls', 'Hospitals', 'Airports', 'Campuses'],
    brands: ['TSG', 'Honeywell', 'Dahua', 'Ravel'],
    accent: 'orange',
    modelType: 'pa',
  },
  {
    id: 'fire-suppression',
    number: '03',
    title: 'FIRE SUPPRESSION SYSTEM',
    shortTitle: 'Fire Suppression',
    tagline: 'Automatic Fire Control & Protection',
    description:
      'Automatic fire control and extinguishing solutions designed to suppress fires rapidly without causing damage to sensitive equipment in mission-critical rooms.',
    image: '/assets/equipment/fire-suppression.png',
    types: [
      'Gas-based suppression systems',
      'Clean agent systems',
      'Specialised suppression solutions',
    ],
    features: [
      'Rapid fire response',
      'Minimal residue',
      'Protection for server rooms, control rooms and electrical panels',
    ],
    accent: 'red',
    modelType: 'suppression',
  },
  {
    id: 'cctv-surveillance',
    number: '04',
    title: 'CCTV & SURVEILLANCE SYSTEM',
    shortTitle: 'CCTV & Surveillance',
    tagline: '24/7 Visual Monitoring & Security',
    description:
      '24/7 monitoring to enhance security across industrial, commercial, and residential premises with high-resolution imaging and remote viewing capabilities.',
    image: '/assets/equipment/cctv-cluster.png',
    secondaryImage: '/assets/equipment/cctv-ptz.png',
    features: [
      'IP and analogue cameras',
      'Remote mobile monitoring',
      'Night vision',
      'Motion detection',
      'Industrial and residential security',
    ],
    accent: 'orange',
    modelType: 'cctv',
  },
  {
    id: 'intruder-alarm',
    number: '05',
    title: 'INTRUDER ALARM SYSTEM',
    shortTitle: 'Intruder Alarm',
    tagline: 'Instant Unauthorised Entry Alerts',
    description:
      'Detect unauthorised entry and provide immediate alerts to occupants and security personnel, ideal for banks, offices, retail stores, warehouses, and residences.',
    image: '/assets/equipment/intruder-alarm.png',
    features: [
      'Motion sensors',
      'Door and window sensors',
      'Audio and visual alerts',
      'CCTV integration',
    ],
    accent: 'red',
    modelType: 'intruder',
  },
  {
    id: 'talk-back',
    number: '06',
    title: 'TALK-BACK SYSTEM',
    shortTitle: 'Talk-Back System',
    tagline: 'Two-Way Emergency Coordination',
    description:
      'Two-way communication solutions enhancing coordination during emergencies and daily operations across industrial plants, control rooms, hospitals, and large facilities.',
    image: '/assets/equipment/talkback-unit.png',
    secondaryImage: '/assets/equipment/talkback-kit.png',
    features: [
      'Clear voice communication',
      'Emergency coordination',
      'PA and fire alarm integration',
    ],
    accent: 'green',
    modelType: 'talkback',
  },
]

export const PRODUCTS: ProductItem[] = [
  {
    id: 'gujarati-hooter',
    code: 'SFE-01',
    name: 'Gujarati Hooter',
    category: 'Hooters & Sirens',
    summary: 'Voice-alert fire hooter item supplied for regional emergency annunciation requirements.',
    image: '/assets/equipment/special-fire-electrics-1.png',
    iconKey: 'bell',
  },
  {
    id: 'revolving-hooter',
    code: 'SFE-02',
    name: 'Revolving Hooter',
    category: 'Hooters & Sirens',
    summary: 'Combined audible hooter and revolving beacon unit for industrial fire alert zones.',
    image: '/assets/equipment/special-fire-electrics-1.png',
    iconKey: 'radio',
  },
  {
    id: 'multitone-hooter',
    code: 'SFE-03',
    name: 'Multitone Hooter',
    category: 'Hooters & Sirens',
    summary: 'Multi-tone audible notification device for fire alarm and evacuation signaling.',
    image: '/assets/equipment/special-fire-electrics-2.png',
    iconKey: 'zap',
  },
  {
    id: 'beam-light',
    code: 'SFE-04',
    name: 'Beam Light',
    category: 'Visual Alerting',
    summary: 'High-visibility emergency lighting unit for industrial and commercial pathways.',
    image: '/assets/equipment/special-fire-electrics-2.png',
    iconKey: 'lightbulb',
  },
  {
    id: 'exit-light',
    code: 'SFE-05',
    name: 'Exit Light',
    category: 'Visual Alerting',
    summary: 'Illuminated emergency egress signage supporting safe evacuation visibility.',
    image: '/assets/equipment/special-fire-electrics-2.png',
    iconKey: 'door',
  },
  {
    id: 'gsm-dialer',
    code: 'SFE-06',
    name: 'GSM Dialer',
    category: 'Power & Communication',
    summary: 'Remote telephone alert module linked with fire and security alarm panels.',
    image: '/assets/equipment/special-fire-electrics-2.png',
    iconKey: 'phone',
  },
  {
    id: 'alarm-panel-battery',
    code: 'SFE-07',
    name: 'Alarm Panel Battery',
    category: 'Power & Communication',
    summary: 'Standby backup battery supply for continuous fire alarm panel operation.',
    image: '/assets/equipment/fire-alarm-system.png',
    iconKey: 'battery',
  },
  {
    id: 'gas-detector',
    code: 'SFE-08',
    name: 'Gas Detector',
    category: 'Detection & Control',
    summary: 'Hazard gas detection sensor for integration with industrial safety alert systems.',
    image: '/assets/equipment/special-fire-electrics-1.png',
    iconKey: 'wind',
  },
  {
    id: 'siren-0-5km',
    code: 'SFE-09',
    name: '0.5 km Industrial Siren',
    category: 'Hooters & Sirens',
    summary: 'Industrial emergency siren for short-range facility and compound alerting.',
    image: '/assets/equipment/special-fire-electrics-1.png',
    iconKey: 'siren-sm',
  },
  {
    id: 'siren-1km',
    code: 'SFE-10',
    name: '1 km Industrial Siren',
    category: 'Hooters & Sirens',
    summary: 'Medium-range industrial siren for plant-wide and campus emergency notification.',
    image: '/assets/equipment/special-fire-electrics-1.png',
    iconKey: 'siren-md',
  },
  {
    id: 'siren-2km',
    code: 'SFE-11',
    name: '2 km Industrial Siren',
    category: 'Hooters & Sirens',
    summary: 'Long-range industrial warning siren for large estates and industrial corridors.',
    image: '/assets/equipment/special-fire-electrics-1.png',
    iconKey: 'siren-lg',
  },
  {
    id: 'booster-circuit',
    code: 'SFE-12',
    name: 'Booster Circuit for Hooter',
    category: 'Power & Communication',
    summary: 'Signal booster circuit designed to drive extended hooter and sounder loops.',
    image: '/assets/equipment/special-fire-electrics-2.png',
    iconKey: 'cpu',
  },
  {
    id: 'pump-panel',
    code: 'SFE-13',
    name: 'Pump Panel',
    category: 'Detection & Control',
    summary: 'Dedicated electrical control panel supporting fire pump system operation.',
    image: '/assets/equipment/fire-alarm-panels.png',
    iconKey: 'gauge',
  },
]

export const PROJECT_STATS: ProjectStat[] = [
  { id: 'govt', value: 150, suffix: '+', label: 'Government Projects', category: 'Public Sector' },
  { id: 'ind', value: 100, suffix: '+', label: 'Industrial Projects', category: 'Manufacturing' },
  { id: 'res', value: 700, suffix: '+', label: 'Residential Projects', category: 'Housing' },
  { id: 'sch', value: 280, suffix: '+', label: 'School Projects', category: 'Education' },
  { id: 'hos', value: 210, suffix: '+', label: 'Hospital Projects', category: 'Healthcare' },
  { id: 'corp', value: 140, suffix: '+', label: 'Corporate Office Projects', category: 'Commercial' },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    label: '01',
    title: 'Planning & Site Survey',
    subtitle: 'Site Survey & System Design',
    description:
      'On-site inspection of architectural layout, risk zones, and infrastructure to engineer a compliant fire alarm blueprint.',
    image: '/assets/process/step-1.png',
  },
  {
    step: 2,
    label: '02',
    title: 'Control Panel Installation',
    subtitle: 'Install Fire Alarm Control Panel',
    description:
      'Mounting and securing the central fire alarm control panel at the designated monitoring point with proper power routing.',
    image: '/assets/process/step-2.png',
  },
  {
    step: 3,
    label: '03',
    title: 'Detector Installation',
    subtitle: 'Install Smoke & Heat Detectors',
    description:
      'Precision ceiling placement of smoke and heat detectors across every zone for rapid early-stage fire sensing.',
    image: '/assets/process/step-3.png',
  },
  {
    step: 4,
    label: '04',
    title: 'Manual Call Point Setup',
    subtitle: 'Install Break Glass Call Points',
    description:
      'Positioning manual break-glass call points along exit routes and key access points for immediate human activation.',
    image: '/assets/process/step-4.png',
  },
  {
    step: 5,
    label: '05',
    title: 'Hooter / Sounder Installation',
    subtitle: 'Install Hooters / Sirens',
    description:
      'Installing audible hooters, sounders, and sirens positioned for clear emergency coverage throughout the premises.',
    image: '/assets/process/step-5.png',
  },
  {
    step: 6,
    label: '06',
    title: 'Wiring & System Testing',
    subtitle: 'Cable Wiring & Testing',
    description:
      'Structured loop cabling, panel termination, zone verification, and live functional testing of every connected device.',
    image: '/assets/process/step-6.png',
  },
  {
    step: 7,
    label: '07',
    title: 'Staff Training & Handover',
    subtitle: 'Staff Training & Documentation',
    description:
      'Operational walkthrough for facility personnel, alarm response guidance, and formal system documentation handover.',
    image: '/assets/process/step-7.png',
  },
]

export const BRAND_PARTNERS = [
  'Honeywell',
  'Ravel',
  'GST',
  'Dahua',
  'Eaton Cooper',
  'Notifier by Honeywell',
  'Apollo',
  'System Sensor',
  'Agni',
  'ASES Security',
  'Morley IAS',
  'Edwards',
  'Simplex',
  'TSG',
]
