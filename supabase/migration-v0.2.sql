-- SPORTDATE.fr V0.2 : confirmation par e-mail et désinscription.
-- À exécuter une fois dans l'éditeur SQL Supabase (projet SPORTDATE.fr), AVANT la mise en ligne de la V0.2.

alter table public.preinscriptions
  add column if not exists jeton uuid not null default gen_random_uuid(),
  add column if not exists confirme_at timestamptz;

create unique index if not exists preinscriptions_jeton_unique on public.preinscriptions (jeton);

-- Le serveur doit pouvoir confirmer (update) et supprimer (delete) une préinscription.
grant update, delete on public.preinscriptions to service_role;
