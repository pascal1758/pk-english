-- PK English V16 — inscription visible dans la base, photo de profil en base, suivi Premium.
-- À exécuter UNE FOIS dans Supabase > SQL Editor (rôle postgres). Le script peut être relancé sans risque.
create extension if not exists pgcrypto;

-- 1) Table des profils : toutes les colonnes utilisées par l'application
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  whatsapp text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles add column if not exists email text not null default '';
alter table public.profiles add column if not exists username text;
alter table public.profiles add column if not exists bio text;
alter table public.profiles add column if not exists country text;
alter table public.profiles add column if not exists city text;
alter table public.profiles add column if not exists learning_goal text;
alter table public.profiles add column if not exists current_level text;
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists avatar_data text;            -- photo compressée (data URL JPEG) enregistrée DANS la base
alter table public.profiles add column if not exists is_premium boolean not null default false;
alter table public.profiles add column if not exists premium_activated_at timestamptz;

alter table public.profiles enable row level security;
drop policy if exists "profile_select_own" on public.profiles;
create policy "profile_select_own" on public.profiles for select to authenticated using (auth.uid() = id);
drop policy if exists "profile_insert_own" on public.profiles;
create policy "profile_insert_own" on public.profiles for insert to authenticated with check (auth.uid() = id);
drop policy if exists "profile_update_own" on public.profiles;
create policy "profile_update_own" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- 2) Déclencheur : chaque nouvelle inscription crée la ligne profil (nom, WhatsApp, e-mail)
create or replace function public.pk_create_profile()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, whatsapp)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'whatsapp', '')
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = case when public.profiles.full_name = '' then excluded.full_name else public.profiles.full_name end,
    whatsapp  = case when public.profiles.whatsapp  = '' then excluded.whatsapp  else public.profiles.whatsapp  end;
  return new;
exception when others then
  raise warning 'pk_create_profile: %', sqlerrm;   -- ne jamais bloquer une inscription
  return new;
end;
$$;
drop trigger if exists pk_auth_user_profile on auth.users;
create trigger pk_auth_user_profile after insert on auth.users
  for each row execute function public.pk_create_profile();

-- 3) Rattrapage : crée ou complète le profil de TOUS les comptes déjà inscrits
insert into public.profiles (id, email, full_name, whatsapp)
select u.id, coalesce(u.email, ''), coalesce(u.raw_user_meta_data->>'full_name', ''), coalesce(u.raw_user_meta_data->>'whatsapp', '')
from auth.users u
on conflict (id) do update set
  email = excluded.email,
  full_name = case when public.profiles.full_name = '' then excluded.full_name else public.profiles.full_name end,
  whatsapp  = case when public.profiles.whatsapp  = '' then excluded.whatsapp  else public.profiles.whatsapp  end;

-- 4) Suivi Premium dans le profil (visible dans le Table Editor)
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
  update public.profiles set is_premium=true, premium_activated_at=coalesce(premium_activated_at,now()) where id=uid;
  return jsonb_build_object('success',true,'lifetime',true,'message','Accès à vie activé pour ce compte.');
end; $$;
revoke all on function public.activate_pk_premium_code(text) from public;
grant execute on function public.activate_pk_premium_code(text) to authenticated;
update public.profiles p set is_premium=true, premium_activated_at=coalesce(p.premium_activated_at, c.activated_at)
from public.pk_premium_activation_codes c where c.user_id = p.id;

-- 5) Vue pour le propriétaire : liste des inscrits (Table Editor > Views > pk_admin_users)
create or replace view public.pk_admin_users as
select p.created_at as inscrit_le, p.full_name as nom, p.whatsapp, p.email, p.username, p.country as pays, p.city as ville,
       p.current_level as niveau, p.is_premium as premium, (p.avatar_data is not null or p.avatar_url is not null) as a_une_photo,
       lp.updated_at as derniere_synchro, p.id
from public.profiles p left join public.learner_progress lp on lp.user_id = p.id
order by p.created_at desc;
revoke all on public.pk_admin_users from anon, authenticated;
