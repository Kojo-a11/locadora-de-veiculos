import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { rentalSchema, uuidOrNull } from '@/lib/validation'
import { daysBetween, todayBR } from '@/lib/dates'
import { brl } from '@/lib/format'
import { createRental } from './actions'

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ from?: string; to?: string; error?: string }>
}

const ERRORS: Record<string, string> = {
  conflict: 'Este veículo acabou de ser reservado para o período escolhido. Tente outras datas.',
  unavailable: 'Veículo indisponível.',
  invalid: 'Período inválido.',
  generic: 'Não foi possível concluir a reserva. Tente novamente.',
}

export default async function ReservarPage({ params, searchParams }: Props) {
  const { id: rawId } = await params
  const sp = await searchParams
  const id = uuidOrNull(rawId)
  if (!id) notFound()

  const supabase = await createClient()
  const { data: vehicle } = await supabase
    .from('vehicles').select('id, brand, model, year, daily_rate').eq('id', id).maybeSingle()
  if (!vehicle) notFound()

  const period = rentalSchema.safeParse({ vehicleId: id, from: sp.from, to: sp.to })
  const estimate = period.success ? daysBetween(period.data.from, period.data.to) * Number(vehicle.daily_rate) : null

  return (
    <form action={createRental} className="mx-auto flex max-w-md flex-col gap-3">
      <h1 className="text-xl font-bold">Reservar {vehicle.brand} {vehicle.model} {vehicle.year}</h1>
      {sp.error && <p className="text-red-600">{ERRORS[sp.error] ?? ERRORS.generic}</p>}
      <input type="hidden" name="vehicleId" value={vehicle.id} />
      <label className="flex flex-col text-sm">Retirada (10h)
        <input type="date" name="from" min={todayBR()} defaultValue={sp.from} required className="rounded border p-2" />
      </label>
      <label className="flex flex-col text-sm">Devolução (10h)
        <input type="date" name="to" min={todayBR()} defaultValue={sp.to} required className="rounded border p-2" />
      </label>
      <p>Diária: {brl(Number(vehicle.daily_rate))}{estimate !== null && <> · Estimativa: <strong>{brl(estimate)}</strong></>}</p>
      <p className="text-xs text-gray-500">O valor final é calculado no servidor no momento da reserva.</p>
      <button className="rounded bg-black p-2 text-white">Confirmar reserva</button>
    </form>
  )
}
