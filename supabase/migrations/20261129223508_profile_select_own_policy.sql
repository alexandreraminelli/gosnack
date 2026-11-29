-- Política RLS que permite o usuário ler o próprio perfil
create policy "Users can read their own profile" on public.profile for
select
    to authenticated using (
        (
            select
                auth.uid ()
        ) = uid
    );

comment on policy "Users can read their own profile" on public.profile is 'Permite que o usuário leia o próprio perfil na tabela `public.profile`.';