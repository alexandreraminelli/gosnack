-- Bucket para imagens de unidades.
-- Bucket público: leitura por URL sem policy.
insert into
    storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
    (
        'unit-images', -- ID
        'unit-images', -- Nome
        true, -- Visibilidade: público
        2097152, -- Limite de arquivo: 2MB
        array['image/jpeg', 'image/png', 'image/webp'] -- Apenas imagens
    )
on conflict (id) do nothing -- Se o bucket já existir, não faz nada
;

-- Policy: seleção apenas para administradores
create policy unit_images_admin_select on storage.objects for
select
    to authenticated using (
        bucket_id = 'unit-images'
        and public.is_admin ()
    );

-- Policy: inserção apenas para administradores
create policy unit_images_admin_insert on storage.objects for insert to authenticated
with
    check (
        bucket_id = 'unit-images'
        and public.is_admin ()
    );

-- Policy: atualização apenas para administradores
create policy unit_images_admin_update on storage.objects
for update
    to authenticated using (
        bucket_id = 'unit-images'
        and public.is_admin ()
    )
with
    check (
        bucket_id = 'unit-images'
        and public.is_admin ()
    );

-- Policy: exclusão apenas para administradores
create policy unit_images_admin_delete on storage.objects for delete to authenticated using (
    bucket_id = 'unit-images'
    and public.is_admin ()
);