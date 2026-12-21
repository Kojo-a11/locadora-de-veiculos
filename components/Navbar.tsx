import Link from 'next/link'
import { getUser } from '@/lib/auth'

export default async function Navbar() {
  const user = await getUser()
  return (
    <nav className="flex items-center gap-4 border-b p-4">
      <Link href="/" className="font-bold">Locadora</Link>
      {user && <Link href="/minhas-reservas">Minhas reservas</Link>}
      {user?.isAdmin && <Link href="/admin">Admin</Link>}
      <div className="ml-auto flex gap-3">
        {user ? (
          <form action="/auth/signout" method="post"><button>Sair</button></form>
        ) : (
          <>
            <Link href="/login">Entrar</Link>
            <Link href="/cadastro">Cadastrar</Link>
          </>
        )}
      </div>
    </nav>
  )
}
