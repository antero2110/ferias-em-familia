"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  CalendarDays,
  Trees,
  Utensils,
  Users,
  CheckSquare,
  Camera,
  Info,
} from "lucide-react";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/roteiro", label: "Roteiro", icon: CalendarDays },
  { href: "/praias", label: "Praias", icon: Trees },
  { href: "/restaurantes", label: "Restaurantes", icon: Utensils },
  { href: "/checklist", label: "Checklist", icon: CheckSquare },
  { href: "/fotos", label: "Fotos", icon: Camera },
  { href: "/informacoes", label: "Info", icon: Info },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <nav className="hidden gap-6 lg:flex">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 rounded-xl px-3 py-2 transition ${
                  active
                    ? "bg-sky-600 text-white"
                    : "hover:bg-slate-100"
                }`}
              >
                <Icon size={18} />
                {link.label}
              </Link>
            );
          })}
        </nav>

      </div>
    </header>
  );
}