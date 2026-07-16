import TimelineCard from "@/components/roteiro/timeline-card";
import { roteiro } from "@/data/roteiro";
import { getTripDay } from "@/utils/tripDay";

const hoje = getTripDay();
export default function Page() {
  return (
    <main className="min-h-screen bg-slate-100">

      <section className="bg-gradient-to-r from-sky-700 to-cyan-500 py-14 text-white">

        <div className="mx-auto max-w-6xl px-6">

          <h1 className="text-5xl font-black">
            📅 Roteiro Completo
          </h1>

          <p className="mt-4 text-xl">
            21 a 30 de Julho de 2026
          </p>

        </div>

      </section>

      <section className="mx-auto max-w-5xl px-6 py-10">

        <div className="space-y-6 border-l-4 border-sky-400 pl-8">

{roteiro.map((item, index) => (
  <TimelineCard
    key={item.dia}
    {...item}
    destaque={index + 1 === hoje}
  />
))}

        </div>

      </section>

    </main>
  );
}