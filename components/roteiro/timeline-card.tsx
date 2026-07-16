"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type Props = {
  dia: number;
  data: string;
  horario: string;
  titulo: string;
  icone: string;
  destaque?: boolean;
  atividades: {
    hora: string;
    icone: string;
    titulo: string;
  }[];
};

export default function TimelineCard({
  dia,
  data,
  horario,
  titulo,
  atividades,
  icone,
  destaque = false,
}: Props) {
  const [aberto, setAberto] = useState(destaque);

  return (
    <div
      className={`relative rounded-3xl border p-6 shadow-lg transition-all duration-300 ${
        destaque
          ? "border-sky-500 bg-sky-600 text-white"
          : "border-slate-200 bg-white"
      }`}
    >
      <div
        className={`absolute -left-3 top-8 h-6 w-6 rounded-full ${
          destaque ? "bg-yellow-400" : "bg-sky-500"
        }`}
      />

      <button
        onClick={() => setAberto(!aberto)}
        className="flex w-full items-center justify-between text-left"
      >
        <div className="flex items-center gap-5">
          <div className="text-5xl">{icone}</div>

          <div>
            <span
              className={`rounded-full px-3 py-1 text-sm font-bold ${
                destaque
                  ? "bg-white text-sky-700"
                  : "bg-sky-100 text-sky-700"
              }`}
            >
              {destaque ? "⭐ HOJE" : `DIA ${dia}`}
            </span>

            <h2 className="mt-3 text-2xl font-bold">
              {titulo}
            </h2>

            <p
              className={`mt-1 font-semibold ${
                destaque ? "text-sky-100" : "text-sky-600"
              }`}
            >
              {data} • {horario}
            </p>
          </div>
        </div>

        {aberto ? <ChevronUp /> : <ChevronDown />}
      </button>
{aberto && (
  <div className="mt-6 border-t border-white/20 pt-5 space-y-3">

    {atividades.map((atividade, index) => (

      <div
        key={index}
        className={`flex items-center gap-4 rounded-xl p-3 ${
          destaque
            ? "bg-white/10"
            : "bg-slate-100"
        }`}
      >

        <div className="text-3xl">
          {atividade.icone}
        </div>

        <div className="flex-1">

          <p className="font-semibold">
            {atividade.titulo}
          </p>

        </div>

        <span className="font-bold">
          {atividade.hora}
        </span>

      </div>

    ))}

  </div>
)}
    </div>
  );
}