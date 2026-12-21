# Locadora de Veículos (Next.js + Supabase)

## Rodar localmente
1. `npm install`
2. Copie `.env.example` para `.env.local` e preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. `npm run dev`

## Deploy na Vercel
- Via CLI: `npm i -g vercel && vercel` (depois `vercel --prod`), definindo as 2 variáveis em Settings > Environment Variables.
- Ou envie esta pasta a um repositório GitHub e importe em vercel.com/new.

## Supabase
Em Authentication > URL Configuration, defina Site URL e Redirect URLs (`https://SEU-APP.vercel.app/**`, `http://localhost:3000/**`).
