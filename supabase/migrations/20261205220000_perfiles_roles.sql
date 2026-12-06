-- PROPUESTA: pendiente de aprobación del responsable de arquitectura/líder.

create type public.rol_usuario as enum ('dueno', 'administrador', 'cajero', 'barbero');

create table public.perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text not null,
  rol public.rol_usuario not null default 'barbero',
  es_barbero boolean not null default false, -- el dueño puede tener también perfil de barbero
  activo boolean not null default true,
  creado_en timestamptz not null default now()
);

-- Devuelve el rol del usuario con sesión (solo si está activo).
create function public.rol_actual()
returns public.rol_usuario
language sql stable security definer set search_path = public
as $$
  select rol from public.perfiles where id = auth.uid() and activo;
$$;

-- Dueño y administrador tienen el mismo nivel administrativo.
create function public.es_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select coalesce(public.rol_actual() in ('dueno', 'administrador'), false);
$$;

-- Al crear un usuario en Auth se crea su perfil con el rol de menor privilegio.
create function public.crear_perfil_nuevo_usuario()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.perfiles (id, nombre)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'nombre', new.email));
  return new;
end;
$$;

create trigger al_crear_usuario
after insert on auth.users
for each row execute function public.crear_perfil_nuevo_usuario();

alter table public.perfiles enable row level security;

create policy "ver perfil propio o admin"
on public.perfiles for select to authenticated
using (id = auth.uid() or public.es_admin());

create policy "solo admin modifica perfiles"
on public.perfiles for update to authenticated
using (public.es_admin()) with check (public.es_admin());