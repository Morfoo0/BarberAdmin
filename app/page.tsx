import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { obtenerPerfilActual } from "@/lib/auth";
import BotonCerrarSesion from "@/components/BotonCerrarSesion";

export default async function Inicio() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const perfil = await obtenerPerfilActual();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-zinc-950 text-white">
      <h1 className="text-2xl font-semibold">El Chachor</h1>
      <p className="text-sm text-zinc-400">Sesión iniciada como {user?.email}</p>
      <p className="text-sm text-zinc-400">Rol: {perfil?.rol ?? "sin perfil"}</p>
      <Link href="/administracion" className="text-sm text-amber-500 underline">
        Administración (solo dueño/administrador)
      </Link>
      <BotonCerrarSesion />
    </main>
  );
}