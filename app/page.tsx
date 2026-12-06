import { createClient } from "@/lib/supabase/server";
import BotonCerrarSesion from "@/components/BotonCerrarSesion";

export default async function Inicio() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-zinc-950 text-white">
      <h1 className="text-2xl font-semibold">El Chachor</h1>
      <p className="text-sm text-zinc-400">Sesión iniciada como {user?.email}</p>
      <BotonCerrarSesion />
    </main>
  );
}