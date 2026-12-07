import { createClient } from "@/lib/supabase/server";
import type { Perfil } from "@/types";

export async function obtenerPerfilActual(): Promise<Perfil | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data } = await supabase
    .from("perfiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (data as Perfil | null) ?? null;
}

export function esAdmin(perfil: Perfil | null): boolean {
  return (
    !!perfil &&
    perfil.activo &&
    (perfil.rol === "dueno" || perfil.rol === "administrador")
  );
}