"use client";

import { voo, mares } from "@/data/info";
import { useWeather } from "@/hooks/useWeather";

export default function InformacoesPage() {
  const weather = useWeather();

  return (
    <main className="min-h-screen bg-slate-100">

      <section className="bg-sky-600 py-12 text-white">
        <div className="mx-auto max-w-6xl px-6">

          <h1 className="text-5xl font-black">
            ℹ️ Informações Úteis
          </h1>

          <p className="mt-3 text-lg opacity-90">
            Tudo o que você precisa durante a viagem.
          </p>

        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-10 md:grid-cols-3">

        {/* Clima */}

        <div className="rounded-3xl bg-white p-6 shadow-lg">

          <h2 className="text-3xl font-bold">
            ☀️ Clima
          </h2>

          {weather ? (
            <>
              <p className="mt-6 text-5xl font-black">
                {Math.round(weather.current.temperature_2m)}°
              </p>

              <p className="mt-2 text-slate-500">
                Vento {Math.round(weather.current.wind_speed_10m)} km/h
              </p>
            </>
          ) : (
            <p className="mt-6 text-slate-500">
              Carregando...
            </p>
          )}

        </div>

        {/* Voos */}

        <div className="rounded-3xl bg-white p-6 shadow-lg">

          <h2 className="text-3xl font-bold">
            ✈️ Voos
          </h2>

          <div className="mt-6 space-y-5">

            <div>

              <strong>✈️ Ida</strong>

              <p>{voo.ida.data}</p>

              <p>{voo.ida.horario}</p>

              <p>Brasília → Porto Seguro</p>

            </div>

            <hr />

            <div>

              <strong>🛫 Volta</strong>

              <p>{voo.volta.data}</p>

              <p>{voo.volta.horario}</p>

              <p>Porto Seguro → Brasília</p>

            </div>

          </div>

        </div>

        {/* Maré */}

        <div className="rounded-3xl bg-white p-6 shadow-lg">

          <h2 className="text-3xl font-bold">
            🌊 Maré
          </h2>

          <p className="mt-6 text-slate-600">
            Consulte a tábua de marés antes de sair para as praias.
          </p>

          <a
            href={mares.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white transition hover:bg-sky-700"
          >
            🌊 Consultar Tábua de Marés
          </a>

        </div>

      </section>

    </main>
  );
}