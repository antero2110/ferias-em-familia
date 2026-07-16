"use client";

import { getNextActivity } from "@/utils/nextActivity";

export default function NextActivity() {
  const next = getNextActivity();

  return (
    <section
      className="
        rounded-[28px] md:rounded-[32px]
        border
        border-cyan-200/40
        bg-gradient-to-r
        from-cyan-100/40
        via-sky-100/30
        to-cyan-50/20
        backdrop-blur-xl
        p-5 md:p-8
        shadow-2xl
      "
    >
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-slate-700">
        PRÓXIMA PARADA
      </p>

      <div className="mt-5 flex items-center gap-5">

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/60 shadow-lg text-4xl">
          {next.icone}
        </div>

        <div className="flex-1">

          <h2 className="text-2xl md:text-5xl font-black text-slate-900">
            {next.titulo}
          </h2>

          <p className="mt-2 text-xl font-semibold text-slate-700">
            {next.data} • {next.horario}
          </p>

          <p className="mt-4 text-slate-700">
            {next.descricao}
          </p>

        </div>

      </div>

    </section>
  );
}