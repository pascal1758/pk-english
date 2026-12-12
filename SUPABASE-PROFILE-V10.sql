 on storage.objects
  for update to authenticated
  using (bucket_id = 'pk-avatars' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'pk-avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "pk_avatar_owner_delete" on storage.objects;
create policy "pk_avatar_owner_delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'pk-avatars' and (storage.foldername(name))[1] = auth.uid()::text);
-- PK ENGLISH V10 : extension des profils apprenants et stockage des photos
-- À exécuter UNE SEULE FOIS dans Supabase > SQL Editor > New query.
-- Ne supprime ni ne recrée les tables existantes.

alter table public.profiles
  add column if not exists username text,
  add column if not exists avatar_url text,
  add column if not exists bio text not null default '',
  add column if not exists country text not null default '',
  add column if not exists city text not null default '',
  add column if not exists learning_goal text not null default 'communication',
  add column if not exists current_level text not null default 'A1';

create unique index if not exists profiles_username_lower_unique
  on public.profiles (lower(username)) where username is not null and username <> '';

-- Bucket public pour afficher les photos de profil ; seuls les propriétaires
-- peuvent téléverser, remplacer ou supprimer leurs propres fichiers.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('pk-avatars', 'pk-avatars', true, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "pk_avatar_public_read" on storage.objects;
create policy "pk_avatar_public_read" on storage.objects
  for select to public using (bucket_id = 'pk-avatars');

drop policy if exists "pk_avatar_owner_insert" on storage.objects;
create policy "pk_avatar_owner_insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'pk-avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "pk_avatar_owner_update" on storage.objects;
create policy "pk_avatar_owner_update"