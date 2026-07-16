"use client";

import { checklist } from "@/data/checklist";
import { useEffect, useState } from "react";

export default function ChecklistPage() {
  const [checked, setChecked] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("checklist");

    if (saved) {
      setChecked(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("checklist", JSON.stringify(checked));
  }, [checked]);

  function toggle(item: string) {
    setChecked((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  }

  const total = checklist.reduce(
    (acc, grupo) => acc + grupo.itens.length,
    0
  );

  return (
    <main className="min-h-screen bg-slate-100">

      <section className="bg-emerald-600 py-12 text-white">
<div className="mt-6 flex gap-3">

  <button
    onClick={() =>
      setChecked(
        checklist.flatMap((grupo) => grupo.itens)
      )
    }
    className="rounded-xl bg-white px-5 py-2 font-bold text-emerald-700"
  >
    ✅ Marcar todos
  </button>

  <button
    onClick={() => setChecked([])}
    className="rounded-xl border border-white px-5 py-2 font-bold"
  >
    🗑 Limpar
  </button>

</div>
        <div className="mx-auto max-w-6xl px-6">

          <h1 className="text-5xl font-black">
            🧳 Checklist
          </h1>

          <p className="mt-3 text-lg">
            {checked.length} de {total} itens concluídos (
{Math.round((checked.length / total) * 100)}%)
          </p>
<div className="mt-4 h-3 overflow-hidden rounded-full bg-emerald-300">
  <div
    className="h-full bg-white transition-all duration-500"
    style={{
      width: `${(checked.length / total) * 100}%`,
    }}
  />
</div>
        </div>

      </section>

      <section className="mx-auto max-w-6xl space-y-6 px-6 py-10">

        {checklist.map((grupo) => (

          <div
            key={grupo.categoria}
            className="rounded-3xl bg-white p-6 shadow-xl"
          >

            <h2 className="mb-5 text-2xl font-bold">
              {grupo.categoria}
            </h2>

            <div className="space-y-3">

              {grupo.itens.map((item) => (

                <label
                  key={item}
                  className="flex cursor-pointer items-center gap-3 rounded-xl p-2 hover:bg-slate-50"
                >

                  <input
                    type="checkbox"
                    checked={checked.includes(item)}
                    onChange={() => toggle(item)}
                    className="h-5 w-5"
                  />

                  <span
                    className={
                      checked.includes(item)
                        ? "text-slate-400 line-through"
                        : ""
                    }
                  >
                    {item}
                  </span>

                </label>

              ))}

            </div>

          </div>

        ))}

      </section>

    </main>
  );
}