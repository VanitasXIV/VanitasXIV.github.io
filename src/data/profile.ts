/** Personal facts reused across sections (About, Contact). Kept in sync with LinkedIn. */
export const PROFILE = {
  fullName: 'Iván Gonzalo Gómez',
  role: 'QA Analyst',
  company: 'Kopius',
  client: 'CME Group',
  // "Tecnicatura Universitaria en Programación Informática"
  degree: 'Associate Degree in Computer Programming',
  university: 'UNSAM',
  location: 'San Martín, Buenos Aires, Argentina',
  email: 'ivangonzalogomez@gmail.com',
} as const

/** Rows of the "ID card" panel in the About section */
export const PROFILE_FACTS: Array<{ label: string; value: string }> = [
  { label: 'Name', value: PROFILE.fullName },
  { label: 'Role', value: `${PROFILE.role} @ ${PROFILE.company}` },
  { label: 'Studying', value: `${PROFILE.degree}, ${PROFILE.university}` },
  { label: 'Location', value: PROFILE.location },
  { label: 'Focus', value: 'Web & mobile QA, web development' },
]
