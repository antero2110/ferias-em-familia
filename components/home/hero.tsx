import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[65vh] overflow-hidden">

      <Image
        src="/images/hero.jpg"
        alt="Porto Seguro"
        fill
        priority
        className="object-cover object-[center_35%]"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-8">

        <div className="max-w-3xl text-white">

          <span className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold">
            🌴 Porto Seguro • Julho 2026
          </span>

          <h1 className="mt-6 text-6xl font-black leading-tight">
            Férias em Família
          </h1>

          <p className="mt-6 max-w-2xl text-xl text-white/90">
            Um guia completo da nossa viagem com roteiro, praias,
            restaurantes, checklist, clima e todas as informações
            importantes.
          </p>

        </div>

      </div>

    </section>
  );
}