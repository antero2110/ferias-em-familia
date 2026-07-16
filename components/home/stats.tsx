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
    <div className="grid grid-cols-2 gap-4 md:grid-cols-5">

      {/* Contagem / Dia da viagem */}
      <div className="col-span-2 rounded-[28px] bg-sky-600 px-6 py-5 text-white shadow-xl md:col-span-1 md:p-6">

        <CalendarDays size={30} />

        <p className="mt-5 text-sm">
          {tripStatus.titulo}
        </p>

        <h2 className="text-4xl font-black md:text-5xl">
          {tripStatus.valor}
        </h2>

        <p>
          {tripStatus.legenda}
        </p>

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