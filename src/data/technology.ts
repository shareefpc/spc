const logo = (name: string) => 'media/technology/' + name + '.svg'

export const technologies = [
  { id: 'figma', name: 'Figma', description: 'Product design & prototyping', logos: [logo('figma')], featured: true },
  { id: 'react', name: 'React', description: 'Component-based interfaces', logos: [logo('react')], featured: true },
  { id: 'nodejs', name: 'Node.js', description: 'API & application logic', logos: [logo('nodejs')], featured: true },
  { id: 'postgresql', name: 'PostgreSQL', description: 'Relational data', logos: [logo('postgresql')] },
  { id: 'html-css', name: 'HTML & CSS', description: 'Page structure & responsive layouts', logos: [logo('html5'), logo('css3')] },
  { id: 'javascript', name: 'JavaScript', description: 'Browser interactions', logos: [logo('javascript')] },
  { id: 'typescript', name: 'TypeScript', description: 'Type-safe application development', logos: [logo('typescript')], featured: true },
  { id: 'mongodb', name: 'MongoDB', description: 'Document-based data storage', logos: [logo('mongodb')], featured: true },
]
