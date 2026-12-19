-- Corre isto uma vez no SQL Editor do Supabase.
create table if not exists public.cook_logs (
  id uuid primary key default gen_random_uuid(),
  recipe_id text not null,
  date date not null default current_date,
  who text not null default '—',
  rating smallint check (rating between 1 and 5),
  text text not null,
  created_at timestamptz not null default now()
);

create index if not exists cook_logs_recipe_idx on public.cook_logs (recipe_id, date desc);

-- Só o servidor (com a service role key) lê e escreve. Sem políticas = ninguém de fora entra.
alter table public.cook_logs enable row level security;

-- Rating de cada um de nós por receita (uma linha por pessoa e receita).
create table if not exists public.recipe_ratings (
  recipe_id text not null,
  who text not null,
  rating smallint not null check (rating between 1 and 5),
  updated_at timestamptz not null default now(),
  primary key (recipe_id, who)
);
alter table public.recipe_ratings enable row level security;

-- As nossas notas, escritas no site.
create table if not exists public.recipe_notes (
  id uuid primary key default gen_random_uuid(),
  recipe_id text not null,
  who text not null default '—',
  text text not null,
  created_at timestamptz not null default now()
);
create index if not exists recipe_notes_recipe_idx on public.recipe_notes (recipe_id, created_at);
alter table public.recipe_notes enable row level security;
