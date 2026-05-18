"use client";

import Link from "next/link";
import { RoleBadge } from "@/src/features/auth/presentation/components/role-badge";
import { useAuth } from "@/src/features/auth/presentation/use-auth";

export default function DashboardPage() {
  const {
    user,
    signOut,
    hasRole,
  } = useAuth();

  return (
    <main className="min-h-screen bg-stone-950 px-6 py-16 text-stone-50">
      <section className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div className="space-y-4">
            <p className="text-sm tracking-[0.24em] text-stone-400 uppercase">
              Dashboard
            </p>
            <h1 className="text-4xl font-semibold tracking-[-0.03em]">
              Sesion autenticada
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-stone-300">
              Esta area queda protegida para cualquier usuario autenticado.
              Desde aqui ya podemos colgar la experiencia real del producto.
            </p>
          </div>

          <div className="space-y-3 rounded-3xl border border-white/10 bg-stone-900/70 p-5">
            <p className="text-sm text-stone-300">
              {user?.name ?? "Usuario"} - {user?.email}
            </p>
            {user ? (
              <RoleBadge role={user.role} />
            ) : null}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          {hasRole("admin") ? (
            <Link
              className="inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-300"
              href="/admin"
            >
              Ir al area admin
            </Link>
          ) : null}
          <button
            className="inline-flex items-center justify-center rounded-full border border-stone-700 px-6 py-3 text-sm font-semibold text-stone-100 transition hover:border-stone-500 hover:bg-stone-900"
            type="button"
            onClick={signOut}
          >
            Cerrar sesion
          </button>
        </div>
      </section>
    </main>
  );
}
