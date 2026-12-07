import Link from "next/link";

export default function AccesoDenegado() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-zinc-950 text-white">
      <h1 className="text-2xl font-semibold">Acceso denegado</h1>
      <p className="text-sm text-zinc-400">
        No tienes permiso para ver esta sección.
      </p>
      <Link href="/" className="text-sm text-amber-500 underline">
        Volver al inicio
      </Link>
    </main>
  );
}