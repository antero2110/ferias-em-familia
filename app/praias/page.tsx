import { praias } from "@/data/praias";

export default function PraiasPage() {
  return (
    <main className="min-h-screen bg-slate-100">

      <section className="bg-cyan-600 py-12 text-white">

        <div className="mx-auto max-w-6xl px-6">

          <h1 className="text-5xl font-black">
            🏖 Praias
          </h1>

          <p className="mt-3">
            As melhores praias da viagem.
          </p>

        </div>

      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">

        <div className="grid gap-6 md:grid-cols-2">

          {praias.map((praia) => (

            <div
              key={praia.nome}
              className="rounded-3xl bg-white p-6 shadow-lg"
            >

              <div className="flex items-center justify-between">

                <h2 className="text-2xl font-bold">
                  {praia.nome}
                </h2>

                <span className="text-yellow-500 text-xl">
                  {"⭐".repeat(praia.nota)}
                </span>

              </div>

              <p className="mt-4 text-slate-600">
                {praia.descricao}
              </p>

              <div className="mt-6 flex justify-between text-sm">

                <span>
                  🚗 {praia.tempo}
                </span>

                <span>
                  {praia.criancas ? "👶 Crianças" : "⚠ Adultos"}
                </span>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}