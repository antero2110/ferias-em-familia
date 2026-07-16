import Hero from "@/components/home/hero";
import Stats from "@/components/home/stats";
import NextActivity from "@/components/home/next-activity";
import Dashboard from "@/components/home/dashboard";

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="relative z-20 mx-auto -mt-20 max-w-7xl px-6">
        <Stats />

        <div className="mt-8">
          <NextActivity />
        </div>

        <div className="mt-8 rounded-[32px] bg-white p-8 shadow-2xl">
          <h2 className="mb-6 text-3xl font-black">
            Explore sua viagem
          </h2>

          <Dashboard />
        </div>
      </section>
    </main>
  );
}