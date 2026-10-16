export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  demoUrl?: string
  repoUrl?: string
  imageUrl?: string
}


export const projects: Project[] = [
  {
    id: 'scanly',
    title: 'Scanly',
    description:
      'AI resume reviewer that scores a PDF against a job posting and lists the fixes to make first. Profiled and optimized the FastAPI backend cutting median analysis time from 3.7s to 1.9s with parallel Gemini calls and a Redis cache.',
    tags: ['Python', 'FastAPI', 'Redis', 'Gemini', 'TypeScript', 'React'],
    demoUrl: 'https://scanlycv.vercel.app/demo',
    repoUrl: 'https://github.com/christianh-9/scanly',
  },
  {
    id: 'commit',
    title: 'Commit',
    description:
       'Mobile-first workout tracker with weekly streaks and a GitHub-style heatmap of the past year. Async FastAPI and PostgreSQL backend with JWT and Google sign-in, and a typed React client generated from the OpenAPI schema.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'TypeScript', 'React'],
    demoUrl: 'https://commit-gyu0.onrender.com/',
    repoUrl: 'https://github.com/christianh-9/commit'
  },
  {
    id: 'overlap',
    title: 'Overlap',
    description:
      'Coming Soon',
    tags: [],
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'jobfold',
    title: 'JobFold',
    description:
      'Coming Soon',
    tags: [],
    repoUrl: '',
  },
]

export const allTags = Array.from(new Set(projects.flatMap((project) => project.tags))).sort()
