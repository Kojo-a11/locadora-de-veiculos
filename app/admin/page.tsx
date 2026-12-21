import { createClient } from '@/lib/supabase/server'
import { brl, fmtDate } from '@/lib/format'
import StatusBadge from '@/components/StatusBadge'
import type { RentalRow, RentalStatus } from '@/types/database'
import { updateRentalStatus } from './actions'

function StatusButton({ id, status, label }: { id: string; status: RentalStatus; label: string }) {
  return (
    <form action={updateRentalStatus}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status} />
      <button className="rounded border px-2 py-0.5 text-xs">{label}</button>
    </form>
  )
}

export default async function AdminRentalsPage() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('rentals')
    .select('id, status, pickup_at, return_at, total_amount, customers(full_name, email), vehicles(brand, model, plate)')
    .order('pickup_at', { ascending: false })
    .limit(100)
  const rentals = (data ?? []) as unknown as RentalRow[]

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead><tr><th>Cliente</th><th>Veículo</th><th>Período</th><th>Total</th><th>Status</th><th>Ações</th></tr></thead>
        <tbody>
          {rentals.map((r) => (
            <tr key={r.id} className="border-t">
              <td>{r.customers?.full_name}<br /><span className="text-gray-500">{r.customers?.email}</span></td>
              <td>{r.vehicles?.brand} {r.vehicles?.model}<br />{r.vehicles?.plate}</td>
              <td>{fmtDate(r.pickup_at)}<br />{fmtDate(r.return_at)}</td>
              <td>{brl(r.total_amount)}</td>
              <td><StatusBadge status={r.status} /></td>
              <td className="flex gap-1 py-2">
                {r.status === 'reserved' && <StatusButton id={r.id} status="in_progress" label="Iniciar" />}
                {r.status === 'in_progress' && <StatusButton id={r.id} status="completed" label="Concluir" />}
                {r.status === 'reserved' && <StatusButton id={r.id} status="cancelled" label="Cancelar" />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
