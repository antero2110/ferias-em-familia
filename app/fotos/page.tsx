export default function FotosPage() {
  const dias = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <main className="min-h-screen bg-slate-100">

      <section className="bg-pink-600 py-12 text-white">

        <div className="mx-auto max-w-7xl px-6">

          <h1 className="text-5xl font-black">
            📸 Fotos da Viagem
          </h1>

          <p className="mt-3">
            Organize as fotos por dia.
          </p>

        </div>

      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">

        <div className="grid gap-6 md:grid-cols-2">

          {dias.map((dia) => (
            <div
              key={dia}
              className="rounded-3xl bg-white p-6 shadow-lg"
            >
              <h2 className="text-2xl font-bold">
                📅 Dia {dia}
              </h2>

              <div className="mt-5 grid grid-cols-3 gap-3">

                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex aspect-square items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 text-4xl"
                  >
                    📷
                  </div>
                ))}

              </div>

            </div>
          ))}

        </div>

      </section>

    </main>
  );
}