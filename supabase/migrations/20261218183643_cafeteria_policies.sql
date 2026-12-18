-- -------------------------------------------------------------------------- --
--                       Políticas RLS para lanchonetes                       --
-- -------------------------------------------------------------------------- --
-- Policy: usuários autenticados veem lanchonetes ativas de unidades visíveis
create policy cafeteria_select_active on public.cafeteria for
select
    to authenticated using (
        active
        and not marked_for_deletion
        -- A unidade precisa estar visível (a RLS de `school_unit` se aplica aqui)
        and exists (
            select
                1
            from
                public.school_unit u
            where
                u.id = cafeteria.school_unit_id
        )
    );

comment on policy cafeteria_select_active on public.cafeteria is 'Usuários autenticados podem ver lanchonetes ativas, não marcadas para deleção e de unidades visíveis';

-- Policy: admin vê também as lanchonetes inativas
create policy cafeteria_select_admin on public.cafeteria for
select
    to authenticated using (
        not marked_for_deletion
        and public.is_admin ()
        and exists (
            select
                1
            from
                public.school_unit u
            where
                u.id = cafeteria.school_unit_id
        )
    );

comment on policy cafeteria_select_admin on public.cafeteria is 'Administradores podem ver lanchonetes ativas e inativas não marcadas para deleção';

-- Policy: apenas admin pode adicionar lanchonetes
create policy cafeteria_insert_admin on public.cafeteria for insert to authenticated
with
    check (public.is_admin ());

comment on policy cafeteria_insert_admin on public.cafeteria is 'Apenas administradores podem adicionar lanchonetes';

-- Policy: apenas admin pode atualizar lanchonetes
create policy cafeteria_update_admin on public.cafeteria
for update
    to authenticated using (public.is_admin ())
with
    check (public.is_admin ());

comment on policy cafeteria_update_admin on public.cafeteria is 'Apenas administradores podem atualizar lanchonetes';

-- Sem policy de delete: a exclusão é lógica (`marked_for_deletion`).