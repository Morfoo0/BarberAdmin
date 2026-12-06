// Tipos compartidos. Reflejan las migraciones propuestas en supabase/migrations/.
// Si cambia una migración, hay que actualizar este archivo.

export type RolUsuario = "dueno" | "administrador" | "cajero" | "barbero";
export type TipoTrabajador = "barbero" | "especialista_spa" | "cajero";
export type TipoProducto = "venta" | "uso_interno" | "herramienta" | "material";

export interface Perfil {
  id: string;
  nombre: string;
  rol: RolUsuario;
  es_barbero: boolean;
  activo: boolean;
  creado_en: string;
}

export interface Sucursal {
  id: string;
  nombre: string;
  activa: boolean;
}

export interface Trabajador {
  id: string;
  perfil_id: string | null;
  sucursal_id: string | null;
  nombre: string;
  telefono: string | null;
  tipo: TipoTrabajador;
  es_dueno: boolean;
  activo: boolean;
  creado_en: string;
}

export interface CategoriaServicio {
  id: string;
  nombre: string;
  activa: boolean;
}

export interface Servicio {
  id: string;
  categoria_id: string;
  nombre: string;
  duracion_min: number;
  activo: boolean;
  creado_en: string;
}

export interface PrecioServicio {
  id: string;
  servicio_id: string;
  precio: number; // MXN
  vigente_desde: string;
  vigente_hasta: string | null; // null = precio vigente
}

export interface Producto {
  id: string;
  nombre: string;
  tipo: TipoProducto;
  precio_venta: number | null;
  costo: number | null;
  stock_minimo: number;
  comision_pct: number | null; // null = aún sin definir
  activo: boolean;
  creado_en: string;
}