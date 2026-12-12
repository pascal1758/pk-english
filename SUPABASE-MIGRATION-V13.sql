-- PK English V13: codes Premium à vie, utilisables par un seul compte.
-- Exécuter une seule fois dans Supabase SQL Editor avec le rôle postgres.
create extension if not exists pgcrypto;
create table if not exists public.pk_premium_activation_codes (
  id bigint generated always as identity primary key,
  code_hash text not null unique,
  user_id uuid unique references auth.users(id) on delete set null,
  activated_at timestamptz,
  created_at timestamptz not null default now(),
  note text
);
alter table public.pk_premium_activation_codes enable row level security;
revoke all on public.pk_premium_activation_codes from anon, authenticated;
create or replace function public.activate_pk_premium_code(p_code text)
returns jsonb language plpgsql security definer set search_path=public,extensions,pg_temp as $$
declare uid uuid := auth.uid(); h text; claimed uuid;
begin
  if uid is null then raise exception 'Connecte-toi avant d’activer ton code.'; end if;
  h := encode(digest(upper(regexp_replace(coalesce(p_code,''),'[^A-Z0-9]','','g')),'sha256'),'hex');
  select user_id into claimed from public.pk_premium_activation_codes where code_hash=h for update;
  if not found then raise exception 'Code invalide ou non enregistré.'; end if;
  if claimed is not null and claimed <> uid then raise exception 'Ce code a déjà été utilisé par un autre compte.'; end if;
  update public.pk_premium_activation_codes set user_id=uid,activated_at=coalesce(activated_at,now()) where code_hash=h and (user_id is null or user_id=uid);
  return jsonb_build_object('success',true,'lifetime',true,'message','Accès à vie activé pour ce compte.');
end; $$;
revoke all on function public.activate_pk_premium_code(text) from public;
grant execute on function public.activate_pk_premium_code(text) to authenticated;
-- Pour créer un code, insérer uniquement son empreinte (jamais le code en clair) :
-- insert into public.pk_premium_activation_codes(code_hash,note)
-- values (encode(digest('PK-CODE-UNIQUE-À-REMPLACER','sha256'),'hex'),'Vente du JJ/MM/AAAA');
