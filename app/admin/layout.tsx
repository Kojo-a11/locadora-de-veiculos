import Link from 'next/link'
import { requireAdmin } from '@/lib/auth'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin() // defesa em profundidade além do proxy
  return (
    <>
      <nav className="mb-4 flex gap-4 border-b pb-2 text-sm">
        <Link href="/admin">Locações</Link>
        <Link href="/admin/veiculos">Frota</Link>
        <Link href="/admin/clientes">Clientes</Link>
      </nav>
      {children}
    </>
  )
}
