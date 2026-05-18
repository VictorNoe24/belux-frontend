"use client";

import Link from "next/link";
import { RoleBadge } from "@/src/features/auth/presentation/components/role-badge";
import { useAuth } from "@/src/features/auth/presentation/use-auth";

export default function AdminPage() {
  const { user } = useAuth();

  return (
    <main className="min-h-screen bg-stone-950 px-6 py-16 text-stone-50">
      <section className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
        <p className="text-sm tracking-[0.24em] text-rose-200 uppercase">
          Admin Area
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">
          Acceso exclusivo para administradores
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-300">
          Este grupo de rutas vive separado en `app/(admin)` y queda protegido
          con `AuthGuard` para el rol `admin`.
        </p>

        <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-stone-900/70 p-5 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="text-sm text-stone-300">
              {user?.name ?? "Administrador"} - {user?.email}
            </p>
            {user ? (
              <RoleBadge role={user.role} />
            ) : null}
          </div>

          <Link
            className="inline-flex items-center justify-center rounded-full border border-stone-700 px-6 py-3 text-sm font-semibold text-stone-100 transition hover:border-stone-500 hover:bg-stone-900"
            href="/dashboard"
          >
            Volver al dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
