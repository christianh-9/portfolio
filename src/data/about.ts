export interface Skill {
  name: string
  level: 'Familiar' | 'Comfortable' | 'Advanced'
  value: number
}

export interface Stat {
  value: string
  label: string
}

export const bio = ``

export const stats: Stat[] = [
  { value: '2+', label: 'years coding' },
  { value: '3+', label: 'projects shipped' },
  { value: '3', label: 'programming languages' },
]

export const skills: Skill[] = [
  { name: 'Python', level: 'Advanced', value: 80 },
  { name: 'JavaScript / TypeScript', level: 'Comfortable', value: 70 },
  { name: 'SQL/Databases', level: 'Comfortable', value: 70 },
  { name: 'Systems / C', level: 'Familiar', value: 40 },
]
