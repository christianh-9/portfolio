export interface SectionLink {
  id: string
  label: string
}

export const sections: SectionLink[] = [
  { id: 'home', label: '~/home' },
  { id: 'about', label: '~/about' },
  { id: 'projects', label: '~/projects' },
  { id: 'resume', label: '~/resume' },
]
