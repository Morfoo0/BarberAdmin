"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function BotonCerrarSesion() {
  const router = useRouter();

  async function cerrarSesion() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      onClick={cerrarSesion}
      className="rounded-md border border-zinc-600 px-4 py-2 text-sm hover:bg-zinc-800"
    >
      Cerrar sesión
    </button>
  );
}