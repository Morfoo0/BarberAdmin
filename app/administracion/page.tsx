import { redirect } from "next/navigation";
import { obtenerPerfilActual, esAdmin } from "@/lib/auth";

export default async function Administracion() {
  const perfil = await obtenerPerfilActual();

  if (!esAdmin(perfil)) {
    redirect("/acceso-denegado");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-2 bg-zinc-950 text-white">
      <h1 className="text-2xl font-semibold">Administración</h1>
      <p className="text-sm text-zinc-400">Solo dueño y administrador.</p>
    </main>
  );
}