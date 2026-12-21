import { createClient } from '@/lib/supabase/server'
import { brl } from '@/lib/format'
import { createVehicle, setVehicleStatus } from './actions'

export default async function AdminVehiclesPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams
  const supabase = await createClient()
  const [{ data: vehicles }, { data: categories }] = await Promise.all([
    supabase.from('vehicles').select('id, plate, brand, model, year, daily_rate, status').order('brand'),
    supabase.from('vehicle_categories').select('id, name').order('name'),
  ])

  return (
    <>
      <form action={createVehicle} className="mb-6 grid grid-cols-2 gap-2 rounded border p-3 sm:grid-cols-4">
        <h2 className="col-span-full font-semibold">Novo veículo</h2>
        {error && <p className="col-span-full text-red-600">Dados inválidos (verifique a placa, ex.: ABC1D23).</p>}
        <select name="categoryId" required className="rounded border p-1">
          {categories?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input name="plate" placeholder="Placa" required className="rounded border p-1" />
        <input name="brand" placeholder="Marca" required className="rounded border p-1" />
        <input name="model" placeholder="Modelo" required className="rounded border p-1" />
        <input name="year" type="number" placeholder="Ano" required className="rounded border p-1" />
        <input name="color" placeholder="Cor" className="rounded border p-1" />
        <select name="transmission" className="rounded border p-1"><option value="manual">Manual</option><option value="automatic">Automático</option></select>
        <select name="fuel" className="rounded border p-1">
          {['flex', 'gasoline', 'ethanol', 'diesel', 'electric', 'hybrid'].map((f) => <option key={f}>{f}</option>)}
        </select>
        <input name="seats" type="number" placeholder="Lugares" defaultValue={5} required className="rounded border p-1" />
        <input name="dailyRate" type="number" step="0.01" placeholder="Diária (R$)" required className="rounded border p-1" />
        <button className="rounded bg-black p-1 text-white">Cadastrar</button>
      </form>

      <table className="w-full text-left text-sm">
        <thead><tr><th>Placa</th><th>Veículo</th><th>Diária</th><th>Status</th><th>Alterar</th></tr></thead>
        <tbody>
          {vehicles?.map((v) => (
            <tr key={v.id} className="border-t">
              <td>{v.plate}</td><td>{v.brand} {v.model} {v.year}</td><td>{brl(Number(v.daily_rate))}</td><td>{v.status}</td>
              <td>
                <form action={setVehicleStatus} className="flex gap-1">
                  <input type="hidden" name="id" value={v.id} />
                  <select name="status" defaultValue={v.status} className="rounded border p-1">
                    <option value="active">Ativo</option><option value="maintenance">Manutenção</option><option value="inactive">Inativo</option>
                  </select>
                  <button className="rounded border px-2">OK</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
