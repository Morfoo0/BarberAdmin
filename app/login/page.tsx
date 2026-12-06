"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
    const router = useRouter();
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [cargando, setCargando] = useState(false);

    async function iniciarSesion(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);
        setCargando(true);

        const supabase = createClient();
        const { error } = await supabase.auth.signInWithPassword({
            email: correo,
            password: contrasena,
        });

        setCargando(false);

        if (error) {

            setError(
                error.status === 400
                    ? "Correo o contraseña incorrectos."
                    : "No se pudo iniciar sesión. Intenta de nuevo."
            );
            return;
        }

        router.push("/");
        router.refresh();
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
            <form
                onSubmit={iniciarSesion}
                className="w-full max-w-sm space-y-4 rounded-xl bg-zinc-900 p-6 text-white shadow-lg"
            >
                <h1 className="text-2xl font-semibold">El Chachor</h1>
                <p className="text-sm text-zinc-400">Inicia sesión para continuar</p>

                <label className="block text-sm">
                    Correo
                    <input
                        type="email"
                        required
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-800 px-3 py-2"
                    />
                </label>

                <label className="block text-sm">
                    Contraseña
                    <input
                        type="password"
                        required
                        value={contrasena}
                        onChange={(e) => setContrasena(e.target.value)}
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-800 px-3 py-2"
                    />
                </label>

                {error && <p className="text-sm text-red-400">{error}</p>}

                <button
                    type="submit"
                    disabled={cargando}
                    className="w-full rounded-md bg-amber-500 py-2 font-medium text-black disabled:opacity-50"
                >
                    {cargando ? "Entrando..." : "Entrar"}
                </button>
            </form>
        </main>
    );
}