// Display the approved service names for legacy CMS copy. Leave routes and links intact.
const ptc = 'PTC | Psychofysieke Training & Coaching'
const ism = 'ISM | Integratief & Systemische Mentoring'
const textFields = new Set(['titel', 'label', 'metaOmschrijving', 'metaTitel', 'voor', 'tekst', 'omschrijving', 'naam', 'linkTekst'])

function displayText(text: string) {
  if (text === 'Mentorschap') return ism
  if (text === 'Performance Training & Coaching') return ptc
  if (text === 'Mentorschap met Reza | WIN Instituut') return ism + ' | WIN'
  if (text === 'Performance Training & Coaching | WIN') return ptc + ' | WIN'
  return text.replace('training & coaching, mentorschap', 'PTC, ISM')
    .replace(/Performance Training & Coaching/g, 'PTC')
    .replace(/\b(?:het )?[Mm]entorschap\b/g, 'ISM')
}

export function metDienstnamen<T>(value: T): T {
  if (Array.isArray(value)) return value.map(item => metDienstnamen(item)) as T
  if (!value || typeof value !== 'object' || Object.getPrototypeOf(value) !== Object.prototype) return value
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [
    key, typeof item === 'string' && textFields.has(key) ? displayText(item) : metDienstnamen(item),
  ])) as T
}
