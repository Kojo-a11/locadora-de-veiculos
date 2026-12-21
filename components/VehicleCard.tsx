import Image from 'next/image'
import Link from 'next/link'
import { brl, vehicleImageUrl } from '@/lib/format'
import type { AvailableVehicle } from '@/types/database'

export default function VehicleCard({ v, from, to }: { v: AvailableVehicle; from?: string; to?: string }) {
  const qs = from && to ? `?from=${from}&to=${to}` : ''
  return (
    <article className="rounded border p-3">
      {v.image_path && (
        <Image src={vehicleImageUrl(v.image_path)} alt={`${v.brand} ${v.model}`} width={400} height={240} className="mb-2 h-40 w-full rounded object-cover" />
      )}
      <h3 className="font-semibold">{v.brand} {v.model} {v.year}</h3>
      <p className="text-sm text-gray-600">{v.category_name} · {v.transmission === 'automatic' ? 'Automático' : 'Manual'} · {v.seats} lugares</p>
      <p className="my-2 font-bold">{brl(v.daily_rate)} <span className="text-sm font-normal">/ dia</span></p>
      <Link href={`/veiculos/${v.id}/reservar${qs}`} className="inline-block rounded bg-black px-3 py-1 text-white">Reservar</Link>
    </article>
  )
}
