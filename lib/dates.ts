// Diária de 10h a 10h, horário de Brasília (UTC-3, sem horário de verão desde 2019).
export const toTimestamptz = (date: string) => `${date}T10:00:00-03:00`
export const todayBR = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' })
export const daysBetween = (from: string, to: string) =>
  Math.max(1, Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000))
