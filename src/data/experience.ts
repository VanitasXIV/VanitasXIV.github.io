/** Year and month, e.g. '2025-03' */
type YearMonth = `${number}-${number}`

export type Job = {
  id: string
  role: string
  company: string
  companyUrl?: string
  /** Company the work was done for, when hired through a consultancy */
  client?: string
  start: YearMonth
  /** Leave empty for the current job */
  end?: YearMonth
  highlights: string[]
  tags: string[]
}

/** Most recent first. Kept in sync with LinkedIn. */
export const JOBS: Job[] = [
  {
    id: 'kopius',
    role: 'Junior QA Analyst',
    company: 'Kopius',
    companyUrl: 'https://kopiustech.com',
    client: 'CME Group',
    start: '2025-05',
    highlights: [
      'QA consultant allocated to the CME Group account since July 2025.',
      'Test the large-scale migration of cmegroup.com from Adobe Experience Manager to Adobe Edge Delivery Services: 500+ tickets verified across new pages, components, bug fixes and regression passes.',
      'Functional, regression and UI testing of the CME Group iOS and Android apps on BrowserStack and real devices.',
      'Analyze Jenkins QA pipeline runs, separating new from recurring failures and reporting the results.',
      'Document defects in Jira with clear reproduction steps, working with developers, the Product Owner and content authors in Agile sprints.',
      '1st place at the Kopius Hackathon 2025 with an AI chatbot for the company intranet.',
    ],
    tags: ['Jira', 'BrowserStack', 'Jenkins', 'Mobile testing', 'Regression testing'],
  },
  {
    id: 'kopius-trainee',
    role: 'Trainee QA Analyst',
    company: 'Kopius',
    companyUrl: 'https://kopiustech.com',
    start: '2025-03',
    end: '2025-05',
    highlights: [
      "Completed Kopius' QA Academy (manual and automation track).",
      'Designed and executed test cases, exploratory sessions and bug reports on practice projects.',
      'Built automated UI tests with Selenium WebDriver, Java and Cucumber (BDD).',
    ],
    tags: ['Selenium', 'Java', 'Cucumber'],
  },
  {
    id: 'computer-repair',
    role: 'Computer Repair Technician',
    company: 'Self-employed',
    start: '2018-04',
    end: '2025-02',
    highlights: ['Diagnosis, repair and upgrades of computers for individual clients.'],
    tags: ['Hardware', 'Troubleshooting'],
  },
]
