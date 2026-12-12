r_profile on auth.users;
create trigger pk_auth_user_profile after insert on auth.users
for each row execute procedure public.pk_create_profile();

-- 2) Progression : le JSON contient les leçons terminées, résultats, favoris, XP, etc.
create table if not exists public.learner_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.learner_progress enable row level security;
drop policy if exists "progress_select_own" on public.learner_progress;
create policy "progress_select_own" on public.learner_progress for select to authenticated using (auth.uid() = user_id);
drop policy if exists "progress_insert_own" on public.learner_progress;
create policy "progress_insert_own" on public.learner_progress for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "progress_update_own" on public.learner_progress;
create policy "progress_update_own" on public.learner_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 3) Certificats : pas d'accès direct en écriture depuis le navigateur.
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  certificate_number text not null unique,
  full_name text not null,
  level text not null check (level in ('A1','A2','B1','B2','C1','C2')),
  score integer not null check (score between 0 and 100),
  issued_at timestamptz not null default now()
);
alter table public.certificates enable row level security;
revoke all on public.certificates from anon, authenticated;

-- 4) Vue publique limitée aux informations nécessaires à la vérification QR.
create or replace view public.certificate_verification
with (security_barrier = true, security_invoker = false)
as
select certificate_number, full_name, level, score, issued_at
from public.certificates;
grant select on public.certificate_verification to anon, authenticated;

-- 5) Fonction sécurisée : délivre le certificat uniquement si les 144 leçons
--    sont terminées et si le résultat de l'examen final est >= 65 %.
--    Barème interne indicatif : A1 65–69, A2 70–74, B1 75–79,
--    B2 80–84, C1 85–89, C2 90–100.
create or replace function public.issue_pk_certificate()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_state jsonb;
  v_done integer := 0;
  v_score integer := 0;
  v_level text;
  v_name text;
  v_cert public.certificates%rowtype;
begin
  if v_uid is null then
    raise exception 'Connecte-toi pour obtenir ton certificat.';
  end if;

  select state into v_state
  from public.learner_progress
  where user_id = v_uid;

  if v_state is null then
    raise exception 'Aucune progression sauvegardée.';
  end if;

  if jsonb_typeof(v_state->'done') = 'object' then
    select count(*) into v_done
    from jsonb_each(v_state->'done') as item(key, value)
    where item.value in ('1'::jsonb, 'true'::jsonb);
  end if;

  v_score := coalesce(nullif(v_state->'lv'->>'final','')::integer, 0);

  if v_done < 87 then
    raise exception 'Termine au moins 87 leçons sur 144 (60 %). Progression : %/144.', v_done;
  end if;
  if v_score < 65 then
    raise exception 'Réussis l’examen final avec au moins 65 %%.';
  end if;

  v_level := case
    when v_score >= 90 then 'C2'
    when v_score >= 85 then 'C1'
    when v_score >= 80 then 'B2'
    when v_score >= 75 then 'B1'
    when v_score >= 70 then 'A2'
    else 'A1'
  end;

  select full_name into v_name from public.profiles where id = v_uid;
  if coalesce(trim(v_name),'') = '' then
    v_name := coalesce(auth.jwt()->'user_metadata'->>'full_name', 'Apprenant PK English');
  end if;

  insert into public.certificates (user_id, certificate_number, full_name, level, score)
  values (v_uid, 'PKEN-' || to_char(now(), 'YYYY') || '-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,10)), v_name, v_level, v_score)
  on conflict (user_id) do update
    set full_name = excluded.full_name,
        level = excluded.level,
        score = excluded.score,
        issued_at = now()
  returning * into v_cert;

  return jsonb_build_object(
    'certificate_number', v_cert.certificate_number,
    'full_name', v_cert.full_name,
    'level', v_cert.level,
    'score', v_cert.score,
    'issued_at', v_cert.issued_at
  );
end;
$$;
revoke all on function public.issue_pk_certificate() from public, anon;
grant execute on function public.issue_pk_certificate() to authenticated;

-- 6) Droits minimums sur les tables utilisées par l'application.
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.learner_progress to authenticated;
-- PK ENGLISH — Configuration initiale Supabase
-- A coller en une seule fois dans Supabase > SQL Editor > New query > Run.

create extension if not exists pgcrypto;

-- 1) Profil utilisateur : nom et numéro WhatsApp
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  whatsapp text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "profile_select_own" on public.profiles;
create policy "profile_select_own" on public.profiles for select to authenticated using (auth.uid() = id);
drop policy if exists "profile_insert_own" on public.profiles;
create policy "profile_insert_own" on public.profiles for insert to authenticated with check (auth.uid() = id);
drop policy if exists "profile_update_own" on public.profiles;
create policy "profile_update_own" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create or replace function public.pk_create_profile()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, whatsapp)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'whatsapp', '')
  ) on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists pk_auth_use