(nullif(v_state->'lv'->>'final','')::integer, 0);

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
-- PK English V11 : appliquer dans Supabase SQL Editor après les migrations précédentes.
-- Seuil de certification : 87 leçons terminées sur 144 (60 %) et examen final >= 65 %.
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

  v_score := coalesce