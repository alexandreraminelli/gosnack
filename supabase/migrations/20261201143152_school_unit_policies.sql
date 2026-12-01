-- Helper: verificar se usuário autenticado é admin
create function public.is_admin () returns boolean language sql stable security definer
set
    search_path = '' as $$
  select exists (
    select 1 from public.profile
    where uid = (select auth.uid())
      and role = 'admin'
      and active
  );
$$;

-- Remove permissão de execução da função para o público em geral
revoke
execute on function public.is_admin ()
from
    public;

-- Fornece permissão de execução da função apenas para usuários autenticados
grant
execute on function public.is_admin () to authenticated;

comment on function public.is_admin is 'Verifica se o usuário autenticado é administrador';

-- Policy: qualquer um vê unidades ativas
create policy school_unit_select_public on public.school_unit for
select
    to anon,
    authenticated using (
        active
        and not marked_for_deletion
    );

comment on policy school_unit_select_public on public.school_unit is 'Qualquer um pode ver unidades que estejam ativas e não marcadas para deleção';

-- Policy: apenas admin pode ver unidades inativas
create policy school_unit_select_admin on public.school_unit for
select
    to authenticated using (
        active = false
        and not marked_for_deletion
        and public.is_admin ()
    );

comment on policy school_unit_select_admin on public.school_unit is 'Apenas administradores podem ver unidades que estejam inativas e não marcadas para deleção';

-- Policy: apenas admin pode adicionar unidades
create policy school_unit_insert_admin on public.school_unit for insert to authenticated
with
    check (public.is_admin ());

comment on policy school_unit_insert_admin on public.school_unit is 'Apenas administradores podem adicionar unidades';

-- Policy: apenas admin pode atualizar unidades
create policy school_unit_update_admin on public.school_unit
for update
    to authenticated using (public.is_admin ())
with
    check (public.is_admin ());

comment on policy school_unit_update_admin on public.school_unit is 'Apenas administradores podem atualizar unidades';