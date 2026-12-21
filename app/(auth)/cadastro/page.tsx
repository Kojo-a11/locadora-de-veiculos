import { signUp } from '../actions'

export default async function CadastroPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams
  return (
    <form action={signUp} className="mx-auto flex max-w-sm flex-col gap-3">
      <h1 className="text-xl font-bold">Criar conta</h1>
      {error && <p className="text-red-600">Não foi possível cadastrar. Verifique os dados (senha com 8+ caracteres).</p>}
      <input name="fullName" placeholder="Nome completo" required className="rounded border p-2" />
      <input name="email" type="email" placeholder="E-mail" required className="rounded border p-2" />
      <input name="password" type="password" placeholder="Senha (mín. 8)" minLength={8} required className="rounded border p-2" />
      <button className="rounded bg-black p-2 text-white">Cadastrar</button>
    </form>
  )
}
