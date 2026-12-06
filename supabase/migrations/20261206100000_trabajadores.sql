-- PROPUESTA: pendiente de aprobación del responsable de arquitectura/líder.
-- Depende de: 20261205220000_perfiles_roles.sql

-- Preparado para futuras sucursales (hoy existe una sola).
create table public.sucursales (
  id uuid primary key default gen_random_uuid(),
  nombre text not null unique,
  activa boolean not null default true
);

create type public.tipo_trabajador as enum ('barbero', 'especialista_spa', 'cajero');

create table public.trabajadores (
  id uuid primary key default gen_random_uuid(),
  perfil_id uuid unique references public.perfiles (id) on delete set null, -- opcional: no todos necesitan acceso al sistema
  sucursal_id uuid references public.sucursales (id),
  nombre text not null,
  telefono text,
  tipo public.tipo_trabajador not null,
  es_dueno boolean not null default false,
  activo boolean not null default true, -- se desactiva, no se borra
  creado_en timestamptz not null default now()
);

alter table public.sucursales enable row level security;
alter table public.trabajadores enable row level security;

-- Todos los usuarios con sesión pueden consultar (la agenda lo necesita).
create policy "consultar sucursales"
on public.sucursales for select to authenticated
using (true);

create policy "consultar trabajadores"
on public.trabajadores for select to authenticated
using (true);

-- Solo dueño y administrador crean, modifican o eliminan.
create policy "admin gestiona sucursales"
on public.sucursales for all to authenticated
using (public.es_admin()) with check (public.es_admin());

create policy "admin gestiona trabajadores"
on public.trabajadores for all to authenticated
using (public.es_admin()) with check (public.es_admin());