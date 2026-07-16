import { trip } from "@/data/trip";

export function getFlight() {
  const hoje = new Date();

  if (hoje < trip.start) {
    return {
      titulo: "Voo de Ida",
      data: "21/07",
      horario: "17:30",
      icone: "✈️",
    };
  }

  return {
    titulo: "Voo de Volta",
    data: "30/07",
    horario: "14:00",
    icone: "🛫",
  };
}