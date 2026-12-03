export interface ResumeEntry {
  id: string
  range: string
  title: string
  org: string
  description?: string
}

export const experience: ResumeEntry[] = [

    {
    id: "4",
    range: "Nov. 2026 - Present",
    title: "FIP Lead Developer",
    org: "FUSION At UCI",
  },
  {
    id: "1",
    range: "Jul. 2026 - Sept. 2026",
    title: "IT Intern",
    org: "AmWest Funding Corp.",
  },
  {
    id: "2",
    range: "Jun. 2025 - Jun. 2026",
    title: "Coding Instructor",
    org: "Coding Mind Academy",
  },
  {
    id: "3",
    range: "Jul. 2025 - Oct. 2025",
    title: "Coding and Robotics Instructor",
    org: "Super Scholar Academy",
  }
]

export const education: ResumeEntry[] = [
  {
    id: 'edu-1',
    range: '2026 — 2028',
    title: 'B.S. in Computer Science',
    org: 'University of California - Irvine',
  },
]

export const resumePdfUrl = '/resume.pdf'
