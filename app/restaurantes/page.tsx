import { restaurantes } from "@/data/restaurantes";

export default function RestaurantesPage() {
  return (
    <main className="min-h-screen bg-slate-100">

      <section className="bg-orange-500 py-12 text-white">

        <div className="mx-auto max-w-6xl px-6">

          <h1 className="text-5xl font-black">
            🍽 Restaurantes
          </h1>

          <p className="mt-3">
            Lugares selecionados para a viagem.
          </p>

        </div>

      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-10 md:grid-cols-2">

        {restaurantes.map((r) => (

          <div
            key={r.nome}
            className="rounded-3xl bg-white p-6 shadow-lg"
          >

            <div className="flex items-center justify-between">

              <h2 className="text-2xl font-bold">
                {r.nome}
              </h2>

              <span className="text-yellow-500">
                {"⭐".repeat(r.nota)}
              </span>

            </div>

            <p className="mt-3 text-slate-600">
              {r.descricao}
            </p>

            <div className="mt-6 flex justify-between">

              <span>
                🍴 {r.especialidade}
              </span>

              <span>
                💲 {r.preco}
              </span>

            </div>

            <div className="mt-3">
              {r.criancas ? "👶 Ideal para crianças" : ""}
            </div>
<div className="mt-6">
  <a
    href={r.mapa}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600"
  >
    📍 Abrir no Google Maps
  </a>
</div>
          </div>

        ))}

      </section>

    </main>
  );
}