import { createClient } from '@/lib/supabase/server'
import { searchSchema, uuidOrNull } from '@/lib/validation'
import { todayBR, toTimestamptz } from '@/lib/dates'
import VehicleCard from '@/components/VehicleCard'
import type { AvailableVehicle } from '@/types/database'

type Props = { searchParams: Promise<{ from?: string; to?: string; category?: string }> }

export default async function HomePage({ searchParams }: Props) {
  const sp = await searchParams
  const supabase = await createClient()
  const { data: categories } = await supabase.from('vehicle_categories').select('id, name').order('name')

  const category = uuidOrNull(sp.category)
  const hasPeriod = Boolean(sp.from || sp.to)
  const parsed = hasPeriod ? searchSchema.safeParse({ from: sp.from, to: sp.to, category: category ?? undefined }) : null
  const periodInvalid = parsed !== null && !parsed.success

  let vehicles: AvailableVehicle[] = []
  if (!periodInvalid) {
    const { data } = await supabase.rpc('available_vehicles', {
      p_start: parsed?.success ? toTimestamptz(parsed.data.from) : null,
      p_end: parsed?.success ? toTimestamptz(parsed.data.to) : null,
      p_category: category,
    })
    vehicles = (data ?? []) as AvailableVehicle[]
  }

  return (
    <>
      <form className="mb-6 flex flex-wrap items-end gap-3" method="get">
        <label className="flex flex-col text-sm">Retirada
          <input type="date" name="from" min={todayBR()} defaultValue={sp.from} className="rounded border p-1" required />
        </label>
        <label className="flex flex-col text-sm">Devolução
          <input type="date" name="to" min={todayBR()} defaultValue={sp.to} className="rounded border p-1" required />
        </label>
        <label className="flex flex-col text-sm">Categoria
          <select name="category" defaultValue={sp.category ?? ''} className="rounded border p-1">
            <option value="">Todas</option>
            {categories?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <button className="rounded bg-black px-4 py-1.5 text-white">Buscar</button>
      </form>

      {periodInvalid && <p className="text-red-600">Período inválido: a retirada não pode ser no passado, a devolução deve ser posterior e o máximo é 90 dias.</p>}
      {!periodInvalid && vehicles.length === 0 && <p>Nenhum veículo disponível para os filtros escolhidos.</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((v) => (
          <VehicleCard key={v.id} v={v} from={parsed?.success ? parsed.data.from : undefined} to={parsed?.success ? parsed.data.to : undefined} />
        ))}
      </div>
    </>
  )
}
