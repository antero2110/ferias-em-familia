import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  Trees,
  Utensils,
  CheckSquare,
  Camera,
  Info,
} from "lucide-react";

const itens = [
  {
    titulo: "Roteiro",
    href: "/roteiro",
    imagem: "/cards/roteiro.jpg",
    icon: CalendarDays,
  },
  {
    titulo: "Praias",
    href: "/praias",
    imagem: "/cards/praias.jpg",
    icon: Trees,
  },
  {
    titulo: "Restaurantes",
    href: "/restaurantes",
    imagem: "/cards/restaurantes.jpg",
    icon: Utensils,
  },
  {
    titulo: "Checklist",
    href: "/checklist",
    imagem: "/cards/checklist.jpg",
    icon: CheckSquare,
  },
  {
    titulo: "Fotos",
    href: "/fotos",
    imagem: "/cards/fotos.jpg",
    icon: Camera,
  },
  {
    titulo: "Informações",
    href: "/informacoes",
    imagem: "/cards/informacoes.jpg",
    icon: Info,
  },
];

export default function Dashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-3 xl:grid-cols-2">
      {itens.map((item) => {
        const Icon = item.icon;

        return (
          <Link
  key={item.href}
  href={item.href}
  className="group"
>
            <div className="overflow-hidden rounded-[28px] bg-white shadow-2xl transition hover:-translate-y-3 hover:scale-[1.03] hover:shadow-2xl">

              <div className="relative h-52">

                <Image
                  src={item.imagem}
                  alt={item.titulo}
                  fill
                  sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/35" />

                <div className="absolute bottom-4 left-4 flex items-center gap-3 text-white">
                  <Icon size={28} />
                  <h2 className="text-2xl font-black">
                    {item.titulo}
                  </h2>
                </div>

              </div>

            </div>
          </Link>
        );
      })}
    </div>
  );
}