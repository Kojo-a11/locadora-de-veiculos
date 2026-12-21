import { createClient } from '@/lib/supabase/server'

export default async function AdminCustomersPage() {
  const supabase = await createClient()
  const { data } = await supabase.from('customers').select('id, full_name, email, phone, created_at').order('created_at', { ascending: false })
  return (
    <table className="w-full text-left text-sm">
      <thead><tr><th>Nome</th><th>E-mail</th><th>Telefone</th></tr></thead>
      <tbody>
        {data?.map((c) => <tr key={c.id} className="border-t"><td>{c.full_name}</td><td>{c.email}</td><td>{c.phone ?? '—'}</td></tr>)}
      </tbody>
    </table>
  )
}
