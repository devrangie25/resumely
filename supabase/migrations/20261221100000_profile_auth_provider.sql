alter table public.profiles
  add column if not exists auth_provider text;

alter table public.profiles
  add constraint profiles_auth_provider_check
  check (
    auth_provider is null
    or auth_provider in ('email', 'google', 'github')
  );

comment on column public.profiles.auth_provider is
  'Primary sign-in provider at account creation: email, google, or github';

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  provider text;
  avatar text;
  display_name text;
begin
  provider := case coalesce(new.raw_app_meta_data ->> 'provider', 'email')
    when 'google' then 'google'
    when 'github' then 'github'
  else 'email'
  end;

  avatar := coalesce(
    new.raw_user_meta_data ->> 'avatar_url',
    new.raw_user_meta_data ->> 'picture',
    new.raw_user_meta_data ->> 'avatar'
  );

  display_name := coalesce(
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'name',
    new.raw_user_meta_data ->> 'user_name',
    split_part(coalesce(new.email, ''), '@', 1)
  );

  insert into public.profiles (id, full_name, avatar_url, email, auth_provider)
  values (
    new.id,
    nullif(display_name, ''),
    avatar,
  case
    when new.email is not null and trim(new.email) <> '' then trim(new.email)
    else null
  end,
  provider
  )
  on conflict (id) do nothing;

  return new;
end;
$$;