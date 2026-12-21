import Link from 'next/link'
import { signIn } from '../actions'

type Props = { searchParams: Promise<{ error?: string; msg?: string; next?: string }> }

export default async function LoginPage({ searchParams }: Props) {
  const { error, msg, next } = await searchParams
  return (
    <form action={signIn} className="mx-auto flex max-w-sm flex-col gap-3">
      <h1 className="text-xl font-bold">Entrar</h1>
      {msg === 'confirm' && <p className="text-green-700">Cadastro feito! Confirme seu e-mail para entrar.</p>}
      {error && <p className="text-red-600">{error === 'credentials' ? 'E-mail ou senha incorretos.' : 'Dados inválidos.'}</p>}
      <input type="hidden" name="next" value={next ?? '/'} />
      <input name="email" type="email" placeholder="E-mail" required className="rounded border p-2" />
      <input name="password" type="password" placeholder="Senha" minLength={8} required className="rounded border p-2" />
      <button className="rounded bg-black p-2 text-white">Entrar</button>
      <Link href="/cadastro" className="text-sm underline">Criar conta</Link>
    </form>
  )
}
