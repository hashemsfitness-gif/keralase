export interface PriceItem {
  id: string
  service: string
  category: string
  price: string
  sessions?: string
  note?: string
  guarantee?: boolean
}

export interface Location {
  id: string
  city: string
  address: string
  phone?: string
  mapsUrl: string
  hours?: string
}

export interface Service {
  id: string
  title: string
  slug: string
  description: string
  shortDesc: string
  icon: string
  features: string[]
  technology?: string
}

export const services: Service[] = [
  {
    id: '1',
    title: 'Tatueringsborttagning',
    slug: 'tatueringsborttagning',
    shortDesc: 'Komplett borttagning med Lutronic PicoPlus — utan ärrbildning.',
    description:
      'Vår avancerade Lutronic PicoPlus pikosekund-laser erbjuder den effektivaste och säkraste tatueringsborttagningen på marknaden. Vi garanterar fullständig borttagning utan ärrbildning på alla hudtyper och tatueringsfärger.',
    icon: '✦',
    technology: 'Lutronic PicoPlus',
    features: [
      'Fullständig borttagningsgaranti',
      'Ingen ärrbildning',
      'Effektiv på alla färger inklusive svåra nyanser',
      'Kortare behandlingstid med pikosekund-teknologi',
      'Smärtminimering med kylning',
      'Fungerar på alla hudtyper (Fitzpatrick I–VI)',
    ],
  },
  {
    id: '2',
    title: 'Håråterväxt / KeraLase',
    slug: 'haratervaxt',
    shortDesc: 'PRP Laser-behandling som stimulerar hårsäckarna tillbaka till liv.',
    description:
      'KeraLase kombinerar avancerad laserteknologi med PRP (Platelet-Rich Plasma) för att stimulera hårsäckarna och naturligt återskapa hårtillväxt. Resultaten är dokumenterade och långvariga.',
    icon: '◈',
    technology: 'PRP Laser',
    features: [
      'Stimulerar vilande hårsäckar',
      'PRP-kombinationsbehandling',
      'Naturlig hårtillväxt utan kirurgi',
      'Effektiv för män och kvinnor',
      'Ingen återhämtningstid',
      'Synliga resultat efter 3–4 behandlingar',
    ],
  },
  {
    id: '3',
    title: 'Hudbehandlingar',
    slug: 'hudbehandlingar',
    shortDesc: 'Behandling av melasma, pigment, rynkor med Lutronic Mosaic 3D & LaseMD Ultra.',
    description:
      'Våra avancerade hudbehandlingar adresserar ett brett spektrum av hudproblem — från melasma och pigmentfläckar till rynkor och hudens textur. Vi använder Lutronic Mosaic 3D och LaseMD Ultra för optimala resultat.',
    icon: '◇',
    technology: 'Lutronic Mosaic 3D & LaseMD Ultra',
    features: [
      'Behandling av melasma & pigmentfläckar',
      'Anti-aging & rynkreducering',
      'Hudtextur & poröppning',
      'Lutronic Mosaic 3D fraktionerad laser',
      'LaseMD Ultra för ytlig föryngring',
      'Skräddarsydd behandlingsplan',
    ],
  },
  {
    id: '4',
    title: 'Helkropps Rödljusterapi',
    slug: 'tjanster',
    shortDesc: 'Smärtlindring, återhämtning och cellföryngring med klinisk rödljusterapi.',
    description:
      'Helkropps rödljusterapi (PBMT) använder kliniska våglängder av rött och nära-infrarött ljus för att stimulera cellulär energiproduktion, minska inflammation och påskynda återhämtning.',
    icon: '◉',
    technology: 'PBMT Red Light',
    features: [
      'Smärtlindring & muskelavslappning',
      'Påskyndad sårläkning',
      'Förbättrad cirkulation',
      'Reducerad inflammation',
      'Cellföryngring & kollagenproduktion',
      'Ingen strålning eller UV',
    ],
  },
  {
    id: '5',
    title: 'Hudanalys OBSERV 520X',
    slug: 'tjanster',
    shortDesc: 'Professionell hudanalys med fluorescens och polariserat ljus.',
    description:
      'OBSERV 520X är en klinisk hudanalysapparat som använder sex olika ljuslägen inklusive fluorescens och polariserat ljus för att avslöja dolda hudproblem som inte syns med blotta ögat.',
    icon: '◎',
    technology: 'OBSERV 520X',
    features: [
      'Fluorescens-analys',
      'Polariserat ljus-kartläggning',
      'Hudpigmentering & melanin',
      'Porer & fetthaltsmätning',
      'Personlig behandlingsrekommendation',
      'Digital journaldokumentation',
    ],
  },
]

export const prices: PriceItem[] = [
  // Tatueringsborttagning
  {
    id: 'p1',
    category: 'Tatueringsborttagning',
    service: 'Liten tatuering (< 5 cm)',
    price: 'Från 990 kr',
    sessions: 'Per behandling',
    guarantee: true,
  },
  {
    id: 'p2',
    category: 'Tatueringsborttagning',
    service: 'Medium tatuering (5–15 cm)',
    price: 'Från 1 490 kr',
    sessions: 'Per behandling',
    guarantee: true,
  },
  {
    id: 'p3',
    category: 'Tatueringsborttagning',
    service: 'Stor tatuering (> 15 cm)',
    price: 'Från 2 490 kr',
    sessions: 'Per behandling',
    guarantee: true,
  },
  {
    id: 'p4',
    category: 'Tatueringsborttagning',
    service: 'Paket 5 behandlingar',
    price: 'Från 3 990 kr',
    sessions: '5 behandlingar',
    note: 'Spara upp till 30%',
    guarantee: true,
  },
  // Håråterväxt
  {
    id: 'p5',
    category: 'Håråterväxt / KeraLase',
    service: 'KeraLase behandling',
    price: '2 990 kr',
    sessions: 'Per behandling',
  },
  {
    id: 'p6',
    category: 'Håråterväxt / KeraLase',
    service: 'Paket 3 behandlingar',
    price: '7 490 kr',
    sessions: '3 behandlingar',
    note: 'Rekommenderat startpaket',
  },
  {
    id: 'p7',
    category: 'Håråterväxt / KeraLase',
    service: 'Paket 6 behandlingar',
    price: '13 990 kr',
    sessions: '6 behandlingar',
    note: 'Bäst resultat',
  },
  // Hudbehandlingar
  {
    id: 'p8',
    category: 'Hudbehandlingar',
    service: 'LaseMD Ultra — yta föryngring',
    price: '2 490 kr',
    sessions: 'Per behandling',
  },
  {
    id: 'p9',
    category: 'Hudbehandlingar',
    service: 'Mosaic 3D — fraktionerad laser',
    price: '3 490 kr',
    sessions: 'Per behandling',
  },
  {
    id: 'p10',
    category: 'Hudbehandlingar',
    service: 'Melasma-paket (4 behandlingar)',
    price: '9 490 kr',
    sessions: '4 behandlingar',
    note: 'Inkl. OBSERV 520X analys',
  },
  // Rödljusterapi
  {
    id: 'p11',
    category: 'Helkropps Rödljusterapi',
    service: 'Enstaka session (20 min)',
    price: '590 kr',
    sessions: 'Per session',
  },
  {
    id: 'p12',
    category: 'Helkropps Rödljusterapi',
    service: 'Paket 10 sessioner',
    price: '4 490 kr',
    sessions: '10 sessioner',
    note: 'Spara 25%',
  },
  // Hudanalys
  {
    id: 'p13',
    category: 'Hudanalys OBSERV 520X',
    service: 'Komplett hudanalys',
    price: '990 kr',
    sessions: 'Inkl. konsultation',
    note: 'Ingår gratis vid bokning av behandling',
  },
]

export const locations: Location[] = [
  {
    id: 'l1',
    city: 'Malmö',
    address: 'Östra Varvsgatan 38, 211 75 Malmö',
    mapsUrl: 'https://maps.google.com/?q=Östra+Varvsgatan+38,+211+75+Malmö',
    hours: 'Mån–Fre: 09:00–18:00',
  },
  {
    id: 'l2',
    city: 'Göteborg',
    address: 'Munkebäck Allé 16, 416 69 Göteborg',
    mapsUrl: 'https://maps.google.com/?q=Munkebäck+Allé+16,+416+69+Göteborg',
    hours: 'Mån–Fre: 09:00–18:00',
  },
  {
    id: 'l3',
    city: 'Jönköping',
    address: 'Kämpeavenyn 25, 553 02 Jönköping',
    mapsUrl: 'https://maps.google.com/?q=Kämpeavenyn+25,+553+02+Jönköping',
    hours: 'Mån–Fre: 09:00–17:00',
  },
  {
    id: 'l4',
    city: 'Värnamo',
    address: 'Malmövägen 12, 331 35 Värnamo',
    mapsUrl: 'https://maps.google.com/?q=Malmövägen+12,+331+35+Värnamo',
    hours: 'Mån–Tor: 09:00–17:00',
  },
]
