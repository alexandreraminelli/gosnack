-- Handler para criar um perfil de usuário na tabela `profile` automaticamente 
-- após o cadastro no Supabase Auth.
create function public.handle_new_user () returns trigger language plpgsql security definer
set
    search_path = '' as $$
begin
  insert into public.profile (uid, email, first_name, last_name, role)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'first_name',
    nullif(new.raw_user_meta_data ->> 'last_name', ''),
    (new.raw_user_meta_data ->> 'role')::public.user_role
  );
  return new;
end;
$$;

comment on function public.handle_new_user is 'Cria o perfil (`public.profile`) quando um usuário é criado no Supabase Auth.';

create trigger on_auth_user_created
after insert on auth.users for each row
execute function public.handle_new_user ();