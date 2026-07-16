import Hero from "@/components/home/hero";
<section className="mx-auto -mt-10 max-w-7xl px-6 relative z-20">
  <Stats />
</section>
import Dashboard from "@/components/home/dashboard";
import NextActivity from "@/components/home/next-activity";
import Stats from "@/components/home/stats";

export default function Home() {
  return (
    <main>

      <Hero />

      <section className="relative z-20 mx-auto -mt-20 max-w-7xl px-6">

        <NextActivity />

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