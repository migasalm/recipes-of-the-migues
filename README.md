# Livro de receitas

As nossas receitas (do Instagram e de blogs), com registos de cada vez que as fazemos.
Next.js (React) no Vercel, com rating, notas e registos no Supabase, protegido por uma password partilhada.

## Estrutura

```
content/recipes/<id>.json   uma receita por ficheiro (com as variantes lá dentro)
public/img/<id>.jpg         a foto de cada receita
app/                        páginas: / (lista), /r/[id] (receita), /login
app/api/logs/[id]           registos de cada vez que fizemos a receita (Supabase)
app/api/notes/[id]          as nossas notas escritas no site (Supabase)
app/api/ratings[/id]        a nota (estrelas) de cada um por receita (Supabase)
components/                 peças da interface (cartão, filtros, ingredientes, registos…)
lib/                        leitura das receitas, base de dados, password
supabase/schema.sql         tabelas da base de dados
middleware.ts               pede a password antes de qualquer página
```

## Formato de uma receita

```json
{
  "id": "birria",
  "title": "Tacos de birria",
  "image": "birria-tacos.jpg",
  "tags": ["Mexicana", "Vaca"],
  "estimated": "Quantidades estimadas",
  "sources": [{ "name": "@autor", "url": "https://…" }],
  "info": ["4 pessoas", "~2 h"],
  "warning": "Aviso opcional",
  "intro": "Frase curta sobre o prato.",
  "ingredients": [{ "group": "Molho", "items": ["2 c. sopa de …"] }],
  "steps": ["Passo 1", "Passo 2"],
  "tip": "Dica opcional",
  "notes": ["Os nossos ajustes"],
  "variants": [{ "title": "Variante: …", "sources": [], "info": [], "intro": "", "ingredients": [], "steps": [] }],
  "logs": [{ "id": "2026-12-20-miguel", "date": "2026-12-20", "who": "Miguel", "rating": 5, "text": "Como correu" }]
}
```

`logs` no ficheiro são registos escritos no repositório (por exemplo, pelo Claude).
Os registos feitos no site ficam no Supabase. A página mostra os dois juntos.

Os filtros da página inicial estão em `lib/recipes.ts` (`FILTERS`).

Antes de enviar alterações: `npm run check` (confirma que todas as receitas estão bem formadas e têm foto).

## Configuração (uma vez)

1. **Supabase**: criar um projeto e correr `supabase/schema.sql` no SQL Editor (pode correr-se outra vez sem problema).
2. **Vercel**: importar este repositório (Framework: Next.js) e pôr as variáveis de ambiente:
   - `SITE_PASSWORD` – a password partilhada
   - `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` – em Supabase → Project Settings → API
3. Cada `git push` para `main` publica uma versão nova.

## Correr localmente

```
cp .env.example .env.local   # e preencher
npm install
npm run dev
```
