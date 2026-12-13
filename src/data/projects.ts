export type ProjectId = 'relay' | 'forma' | 'signal'

export interface Project {
  id: ProjectId
  name: string
  category: string
  kind: 'Interactive demo' | 'Design concept'
  description: string
  image: string
  imageAlt: string
  tags: string[]
  notes: { title: string; body: string }[]
}

export const projects: Project[] = [
  {
    id: 'relay',
    name: 'Relay',
    category: 'Full-stack web app',
    kind: 'Interactive demo',
    description: 'A client request workspace for small teams to capture incoming work and track what’s resolved.',
    image: 'media/relay.webp',
    imageAlt: 'Relay request inbox with open and resolved items',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    notes: [
      { title: 'Design approach', body: 'One required field lets clients submit work quickly. The same screen shows the team which requests are open and which have been resolved.' },
      { title: 'Proposed architecture', body: 'A React workspace would read and update requests through a Node.js API. PostgreSQL would store workspaces, members, and requests, with access checked for every read and update.' },
    ],
  },
  {
    id: 'forma',
    name: 'Forma',
    category: 'Product design',
    kind: 'Design concept',
    description: 'A mobile booking flow that makes it easy to choose a time and review it before confirming.',
    image: 'media/forma.webp',
    imageAlt: 'Forma appointment booking interfaces showing time selection and review',
    tags: ['Figma', 'UI/UX', 'Prototyping'],
    notes: [
      { title: 'The flow', body: 'Show available days first and reveal time slots when someone chooses a day. Leave both choices visible so they can change the time without starting over.' },
      { title: 'Interaction details', body: 'Pair the date and time in the review step. Use clear labels, keyboard-friendly controls, and a confirmation that repeats the booking details.' },
    ],
  },
  {
    id: 'signal',
    name: 'Signal',
    category: 'Dashboard design & development',
    kind: 'Interactive demo',
    description: 'A product analytics dashboard for comparing where visits come from over a chosen period.',
    image: 'media/signal.webp',
    imageAlt: 'Signal analytics dashboard with traffic charts and summary metrics',
    tags: ['Data visualization', 'UI design'],
    notes: [
      { title: 'Interface', body: 'Keep the date range above the chart. Horizontal bars make channels easy to compare, and the exact counts sit alongside them.' },
      { title: 'Proposed data flow', body: 'Store visit events once and aggregate daily channel totals. A reporting API would return totals for a validated date range from the same dataset used for charts and exports.' },
    ],
  },
]
