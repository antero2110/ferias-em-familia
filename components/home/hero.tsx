import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[50vh] md:h-[75vh] overflow-hidden">

      <Image
        src="/images/hero.jpg"
        alt="Porto Seguro"
        fill
        priority
        className="object-cover object-[center_28%]"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 md:px-8">

        <div className="max-w-3xl text-white">

          <span className="inline-flex rounded-full bg-sky-500 px-3 py-2 text-sm font-semibold md:px-4 md:text-base">
            🌴 Porto Seguro • Julho 2026
          </span>

          <h1 className="mt-4 text-4xl font-black leading-tight md:mt-6 md:text-6xl">
            Férias em Família
          </h1>

          <p className="mt-4 max-w-xl text-base md:mt-6 md:text-xl">
            Um guia completo da nossa viagem com roteiro, praias,
            restaurantes, checklist, clima e todas as informações
            importantes.
          </p>

        </div>

      </div>

    </section>
  );
}