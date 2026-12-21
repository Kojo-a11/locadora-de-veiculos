import { z } from 'zod'
import { daysBetween, todayBR } from './dates'

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((d) => !Number.isNaN(Date.parse(d)), 'Data inválida')
const checkPeriod = (v: { from: string; to: string }) =>
  v.from >= todayBR() && v.to > v.from && daysBetween(v.from, v.to) <= 90

export const searchSchema = z
  .object({ from: isoDate, to: isoDate, category: z.string().uuid().optional() })
  .refine(checkPeriod, 'Período inválido')

export const rentalSchema = z
  .object({ vehicleId: z.string().uuid(), from: isoDate, to: isoDate })
  .refine(checkPeriod, 'Período inválido')

export const uuidOrNull = (v?: string | null) => {
  const r = z.string().uuid().safeParse(v)
  return r.success ? r.data : null
}

// Evita open redirect: só aceita caminhos internos
export const safeNext = (n?: string | null) =>
  n && n.startsWith('/') && !n.startsWith('//') && !n.includes('\\') ? n : '/'

export const credentialsSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(72),
})

export const vehicleSchema = z.object({
  categoryId: z.string().uuid(),
  plate: z.string().trim().toUpperCase().regex(/^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/),
  brand: z.string().trim().min(1).max(60),
  model: z.string().trim().min(1).max(60),
  year: z.coerce.number().int().min(1990).max(new Date().getFullYear() + 1),
  color: z.string().trim().max(30).optional(),
  transmission: z.enum(['manual', 'automatic']),
  fuel: z.enum(['flex', 'gasoline', 'ethanol', 'diesel', 'electric', 'hybrid']),
  seats: z.coerce.number().int().min(1).max(15),
  dailyRate: z.coerce.number().positive().max(100000),
})
