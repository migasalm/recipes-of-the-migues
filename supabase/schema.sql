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
