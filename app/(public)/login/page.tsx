"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/src/features/auth/presentation/use-auth";

export default function LoginPage() {
  const router = useRouter();
  const searchParams =
    useSearchParams();
  const { signIn } = useAuth();
  const [email, setEmail] =
    useState("");
  const [password, setPassword] =
    useState("");
  const [isSubmitting, setIsSubmitting] =
    useState(false);
  const [error, setError] =
    useState<string | null>(null);

  const nextPath =
    searchParams.get("next") ??
    "/dashboard";

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const user = await signIn({
        email,
        password,
      });

      router.replace(
        user.role === "admin"
          ? "/admin"
          : nextPath,
      );
    } catch {
      setError(
        "No fue posible iniciar sesion. Revisa tus credenciales o la conexion con la API.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-950 px-6 py-16 text-stone-50">
      <section className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
        <p className="text-sm tracking-[0.24em] text-amber-200 uppercase">
          Belux Access
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em]">
          Iniciar sesion
        </h1>
        <p className="mt-3 text-sm leading-7 text-stone-300">
          Esta pantalla ya esta lista para conectarse al endpoint real de auth
          dentro de la arquitectura por features y roles.
        </p>

        <form
          className="mt-8 space-y-4"
          onSubmit={handleSubmit}
        >
          <label className="block">
            <span className="mb-2 block text-sm text-stone-200">
              Email
            </span>
            <input
              className="w-full rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 outline-none transition placeholder:text-stone-500 focus:border-amber-300"
              type="email"
              value={email}
              onChange={(event) =>
                setEmail(
                  event.target.value,
                )
              }
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm text-stone-200">
              Password
            </span>
            <input
              className="w-full rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 outline-none transition placeholder:text-stone-500 focus:border-amber-300"
              type="password"
              value={password}
              onChange={(event) =>
                setPassword(
                  event.target.value,
                )
              }
              placeholder="••••••••"
              required
            />
          </label>

          {error ? (
            <p className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </p>
          ) : null}

          <button
            className="w-full rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Entrando..."
              : "Entrar"}
          </button>
        </form>

        <div className="mt-6 text-sm text-stone-400">
          <Link
            className="text-stone-200 underline decoration-white/20 underline-offset-4"
            href="/"
          >
            Volver al inicio
          </Link>
        </div>
      </section>
    </main>
  );
}
