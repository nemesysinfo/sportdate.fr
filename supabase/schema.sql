-- SPORTDATE.fr : préinscriptions (à exécuter dans l'éditeur SQL Supabase, projet SPORTDATE.fr, région Londres eu-west-2).

create table if not exists public.preinscriptions (
  id               bigint generated always as identity primary key,
  email            text not null,
  prenom           text,
  ville            text not null,
  ville_cle        text not null,
  code_postal      text not null,
  sports           text[] not null,
  intentions       text[] not null,
  organisateur     boolean not null default false,
  consentement_at  timestamptz not null,
  jeton            uuid not null default gen_random_uuid(),
  confirme_at      timestamptz,
  created_at       timestamptz not null default now()
);

create unique index if not exists preinscriptions_email_unique on public.preinscriptions (lower(email));
create unique index if not exists preinscriptions_jeton_unique on public.preinscriptions (jeton);
create index if not exists preinscriptions_ville_cle on public.preinscriptions (ville_cle);

-- Aucun accès public direct : seul le serveur (clé service_role) lit et écrit.
alter table public.preinscriptions enable row level security;

-- Compteurs par ville, sans donnée individuelle.
create or replace view public.stats_villes
with (security_invoker = true) as
select min(ville) as ville, ville_cle, count(*)::int as total
from public.preinscriptions
group by ville_cle;

-- Accès du serveur (clé secrète / service_role). Nécessaire sur les projets Supabase récents.
grant select, insert, update, delete on public.preinscriptions to service_role;
grant select on public.stats_villes to service_role;
grant usage, select on all sequences in schema public to service_role;
