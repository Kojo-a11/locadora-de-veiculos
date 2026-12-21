import { createClient } from '@/lib/supabase/server'
import { requireUser } from '@/lib/auth'
import { brl, fmtDate } from '@/lib/format'
import StatusBadge from '@/components/StatusBadge'
import type { RentalRow } from '@/types/database'
import { cancelRental } from './actions'

export default async function MinhasReservasPage() {
  await requireUser()
  const supabase = await createClient()
  // A RLS já filtra: o cliente só recebe as próprias locações
  const { data } = await supabase
    .from('rentals')
    .select('id, status, pickup_at, return_at, total_amount, vehicles(brand, model, plate)')
    .order('created_at', { ascending: false })
  const rentals = (data ?? []) as unknown as RentalRow[]

  return (
    <>
      <h1 className="mb-4 text-xl font-bold">Minhas reservas</h1>
      {rentals.length === 0 && <p>Você ainda não tem reservas.</p>}
      <ul className="flex flex-col gap-3">
        {rentals.map((r) => (
          <li key={r.id} className="flex items-center justify-between rounded border p-3">
            <div>
              <p className="font-semibold">{r.vehicles?.brand} {r.vehicles?.model} ({r.vehicles?.plate})</p>
              <p className="text-sm">{fmtDate(r.pickup_at)} → {fmtDate(r.return_at)} · {brl(r.total_amount)}</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={r.status} />
              {r.status === 'reserved' && (
                <form action={cancelRental}>
                  <input type="hidden" name="id" value={r.id} />
                  <button className="text-sm text-red-700 underline">Cancelar</button>
                </form>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
