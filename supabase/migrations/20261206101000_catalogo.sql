-- PROPUESTA: pendiente de aprobación del responsable de arquitectura/líder.
-- Depende de: 20261205220000_perfiles_roles.sql

create table public.categorias_servicio (
  id uuid primary key default gen_random_uuid(),
  nombre text not null unique,
  activa boolean not null default true
);

create table public.servicios (
  id uuid primary key default gen_random_uuid(),
  categoria_id uuid not null references public.categorias_servicio (id),
  nombre text not null,
  duracion_min integer not null check (duracion_min > 0),
  activo boolean not null default true,
  creado_en timestamptz not null default now()
);

-- Historial de precios: un cambio de precio NO modifica operaciones pasadas.
create table public.precios_servicio (
  id uuid primary key default gen_random_uuid(),
  servicio_id uuid not null references public.servicios (id) on delete cascade,
  precio numeric(12,2) not null check (precio >= 0), -- MXN
  vigente_desde timestamptz not null default now(),
  vigente_hasta timestamptz,
  check (vigente_hasta is null or vigente_hasta > vigente_desde)
);

-- Solo puede haber un precio vigente por servicio.
create unique index un_precio_vigente_por_servicio
on public.precios_servicio (servicio_id) where vigente_hasta is null;

create type public.tipo_producto as enum ('venta', 'uso_interno', 'herramienta', 'material');

create table public.productos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  tipo public.tipo_producto not null,
  precio_venta numeric(12,2) check (precio_venta >= 0),
  costo numeric(12,2) check (costo >= 0),
  stock_minimo integer not null default 0 check (stock_minimo >= 0),
  comision_pct numeric(5,2) check (comision_pct between 0 and 100), -- null = aún sin definir
  activo boolean not null default true,
  creado_en timestamptz not null default now()
);

alter table public.categorias_servicio enable row level security;
alter table public.servicios enable row level security;
alter table public.precios_servicio enable row level security;
alter table public.productos enable row level security;

-- Consulta: cualquier usuario con sesión.
create policy "consultar categorias" on public.categorias_servicio
for select to authenticated using (true);

create policy "consultar servicios" on public.servicios
for select to authenticated using (true);

create policy "consultar precios" on public.precios_servicio
for select to authenticated using (true);

create policy "consultar productos" on public.productos
for select to authenticated using (true);

-- Modificación: solo dueño y administrador.
create policy "admin gestiona categorias" on public.categorias_servicio
for all to authenticated using (public.es_admin()) with check (public.es_admin());

create policy "admin gestiona servicios" on public.servicios
for all to authenticated using (public.es_admin()) with check (public.es_admin());

create policy "admin gestiona precios" on public.precios_servicio
for all to authenticated using (public.es_admin()) with check (public.es_admin());

create policy "admin gestiona productos" on public.productos
for all to authenticated using (public.es_admin()) with check (public.es_admin());