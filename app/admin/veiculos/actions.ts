'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/auth'
import { vehicleSchema } from '@/lib/validation'

export async function createVehicle(formData: FormData) {
  await requireAdmin()
  const parsed = vehicleSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) redirect('/admin/veiculos?error=1')

  const d = parsed.data
  const supabase = await createClient()
  const { error } = await supabase.from('vehicles').insert({
    category_id: d.categoryId, plate: d.plate, brand: d.brand, model: d.model, year: d.year,
    color: d.color || null, transmission: d.transmission, fuel: d.fuel, seats: d.seats, daily_rate: d.dailyRate,
  })
  if (error) redirect('/admin/veiculos?error=1')
  revalidatePath('/admin/veiculos')
  redirect('/admin/veiculos')
}

const statusSchema = z.object({ id: z.string().uuid(), status: z.enum(['active', 'maintenance', 'inactive']) })

export async function setVehicleStatus(formData: FormData) {
  await requireAdmin()
  const parsed = statusSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return
  const supabase = await createClient()
  await supabase.from('vehicles').update({ status: parsed.data.status }).eq('id', parsed.data.id)
  revalidatePath('/admin/veiculos')
}
