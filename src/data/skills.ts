export type SkillGroup = {
  id: string
  title: string
  skills: string[]
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Kotlin', 'Java', 'C++', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: ['React', 'HTML', 'CSS', 'Three.js', 'Vite'],
  },
  {
    id: 'backend-data',
    title: 'Backend & Data',
    skills: ['Node.js', 'REST APIs', 'PostgreSQL', 'MySQL', 'InfluxDB', 'Docker'],
  },
  {
    id: 'qa',
    title: 'QA & Testing',
    skills: [
      'Manual testing',
      'Mobile testing',
      'Regression testing',
      'Selenium',
      'Cucumber (BDD)',
      'BrowserStack',
      'Jenkins',
      'Postman',
    ],
  },
  {
    id: 'workflow',
    title: 'Workflow',
    skills: ['Git', 'GitHub', 'Jira', 'Agile / Scrum'],
  },
]
