"use client";

import {
  CalendarDays,
  Plane,
  Sun,
  Waves,
  MapPin,
} from "lucide-react";

import { useWeather } from "@/hooks/useWeather";
import { getTripStatus } from "@/utils/countdown";
import { getNextActivity } from "@/utils/nextActivity";
import { getFlight } from "@/utils/flight";

export default function Stats() {
  const weather = useWeather();
  const tripStatus = getTripStatus();
  const next = getNextActivity();
  const flight = getFlight();

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-5">

{/* Contagem */}

<div className="col-span-2 rounded-[24px] bg-sky-600 px-5 py-4 text-white shadow-xl md:col-span-1 md:rounded-[28px] md:p-6">

  <div className="flex items-center justify-between">

    <div>

      <p className="text-sm uppercase tracking-wider opacity-90">
        {tripStatus.titulo}
      </p>

      <div className="mt-1 flex items-end gap-2">

        <span className="text-5xl font-black md:text-6xl">
          {tripStatus.valor}
        </span>

        <span className="mb-1 text-lg">
          {tripStatus.legenda}
        </span>

      </div>

    </div>

    <CalendarDays
      size={38}
      className="opacity-90"
    />

  </div>

</div>

      {/* Voo */}

      <div className="rounded-[28px] bg-white p-5 shadow-xl">

        <Plane size={36} />

        <p className="mt-5 text-sm text-slate-500">
          Voo
        </p>

        <h2 className="text-xl font-bold">
          21/07 • 17:30
        </h2>

      </div>

      {/* Clima */}

      <div className="rounded-[28px] bg-white p-5 shadow-xl">

        <Sun
          size={36}
          className="text-yellow-500"
        />

        <p className="mt-5 text-sm text-slate-500">
          Clima
        </p>

        {weather ? (
          <>
            <h2 className="text-3xl font-black">
              {Math.round(weather.current.temperature_2m)}°
            </h2>

            <p className="text-sm text-slate-500">
              Vento {Math.round(weather.current.wind_speed_10m)} km/h
            </p>
          </>
        ) : (
          <p>Carregando...</p>
        )}

      </div>

      {/* Maré */}

<div className="rounded-[28px] bg-white p-5 shadow-xl">

  <Plane size={36} />

  <p className="mt-5 text-sm text-slate-500">
    {flight.titulo}
  </p>

  <h2 className="text-xl font-bold">
    {flight.icone} {flight.data}
  </h2>

  <p className="text-slate-500">
    {flight.horario}
  </p>

</div>

      {/* Próxima atividade */}

      <div className="rounded-[28px] bg-white p-5 shadow-xl">

        <MapPin
          size={36}
          className="text-red-500"
        />

        <p className="mt-5 text-sm text-slate-500">
          Próxima atividade
        </p>

        <h2 className="text-xl font-bold">
          {next.icone} {next.titulo}
        </h2>

        <p className="text-sm">
          {next.data} • {next.horario}
        </p>

      </div>

    </div>
  );
}