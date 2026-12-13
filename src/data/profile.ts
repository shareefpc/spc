import { Github, Instagram, Linkedin, Mail, UserRound, MapPin, Code2, GraduationCap, BriefcaseBusiness } from 'lucide-react'

export const profile = {
  name: 'Shareef PC',
  wordmark: 'SHAREEF',
  role: 'Full-stack developer',
  eyebrow: 'Full-stack developer & product designer',
  heroHeading: ['I design and build', 'products for the web.'],
  intro: 'I work across product design and development, from mapping a workflow to building the interface, API, and database behind it.',
  aboutHeading: 'Hi, I’m Shareef.',
  about: 'I’m a BCA student exploring the intersection of software development, product design, and digital product thinking. I enjoy turning ideas into practical, user-focused solutions and continuously improving my skills through hands-on projects.',
  contactHeading: 'Let’s build something meaningful.',
  contactIntro: 'Tell me what you’re working on and where you’d like a hand.',
  location: 'Kerala, India',
  focus: 'Full-stack development & product design',
  education: 'BCA',
  availability: 'Open to opportunities',
  email: 'shareefpcofficial@gmail.com',
  github: 'https://github.com/shareefpc',
  linkedin: 'https://www.linkedin.com/in/muhammed-shareef-p-c-7555061b9/',
  instagram: 'https://www.instagram.com/shareefpc_',
  portrait: { small: 'media/shareef-studio-violet-640.webp', large: 'media/shareef-studio-violet-1120.webp' },
}

export const socials = [
  { label: 'GitHub', href: profile.github, icon: Github, external: true },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin, external: true },
  { label: 'Instagram', href: profile.instagram, icon: Instagram, external: true },
  { label: 'Email', href: 'mailto:' + profile.email, icon: Mail, external: false },
]

export const personalDetails = [
  { label: 'Name', value: profile.name, icon: UserRound },
  { label: 'Location', value: profile.location, icon: MapPin },
  { label: 'Focus', value: profile.focus, icon: Code2 },
  { label: 'Education', value: profile.education, icon: GraduationCap },
  { label: 'Availability', value: profile.availability, icon: BriefcaseBusiness },
]

export function assetPath(path: string) {
  return import.meta.env.BASE_URL + path
}
