export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-1 overflow-hidden bg-stone-950 text-stone-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(245,158,11,0.22),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(249,115,22,0.16),_transparent_28%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-white/10" />

      <section className="relative mx-auto flex w-full max-w-6xl flex-col justify-center px-6 py-20 sm:px-10 lg:px-12">
        <div className="mb-8 w-fit rounded-full border border-amber-400/30 bg-amber-300/10 px-4 py-2 text-sm tracking-[0.2em] text-amber-200 uppercase">
          Belux
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-8">
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-[-0.04em] sm:text-6xl">
              Frontend listo para empezar el flujo de autenticacion.
            </h1>

            <p className="max-w-2xl text-base leading-8 text-stone-300 sm:text-lg">
              La base del proyecto ya tiene clientes API, provider global de
              auth, roles en dominio y guardas para separar areas publicas,
              autenticadas y administrativas.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                className="inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-300"
                href="/login"
              >
                Ir a login
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full border border-stone-700 px-6 py-3 text-sm font-semibold text-stone-100 transition hover:border-stone-500 hover:bg-stone-900"
                href="/dashboard"
              >
                Ir a dashboard
              </a>
            </div>
          </div>

          <div
            id="auth-status"
            className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur"
          >
            <p className="text-sm tracking-[0.24em] text-stone-400 uppercase">
              Auth setup
            </p>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4">
                <p className="text-sm font-medium text-emerald-200">
                  API clients configurados
                </p>
                <p className="mt-1 text-sm text-stone-300">
                  `publicApi` y `privateApi` listos para consumir la API.
                </p>
              </div>
              <div className="rounded-2xl border border-sky-400/20 bg-sky-400/10 p-4">
                <p className="text-sm font-medium text-sky-200">
                  Roles y guardas listos
                </p>
                <p className="mt-1 text-sm text-stone-300">
                  La app ya distingue acceso publico, autenticado y admin.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4">
                <p className="text-sm font-medium text-amber-200">
                  Siguiente paso
                </p>
                <p className="mt-1 text-sm text-stone-300">
                  Conectar el backend real y refinar permisos por feature.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
