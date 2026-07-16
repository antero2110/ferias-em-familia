import { trip } from "@/data/trip";

export function getTripStatus() {
  const hoje = new Date();

  hoje.setHours(0, 0, 0, 0);

  const inicio = new Date(trip.start);
  inicio.setHours(0, 0, 0, 0);

  const fim = new Date(trip.end);
  fim.setHours(0, 0, 0, 0);

  // Antes da viagem
  if (hoje < inicio) {
    const diff = inicio.getTime() - hoje.getTime();

    return {
      titulo: "Faltam",
      valor: Math.ceil(diff / (1000 * 60 * 60 * 24)),
      legenda: "dias",
    };
  }

  // Durante a viagem
  if (hoje <= fim) {
    const diff =
      Math.floor(
        (hoje.getTime() - inicio.getTime()) /
          (1000 * 60 * 60 * 24)
      ) + 1;

    return {
      titulo: "Hoje é",
      valor: diff,
      legenda: `DIA ${diff}`,
    };
  }

  // Depois da viagem
  return {
    titulo: "Status",
    valor: "✔",
    legenda: "Viagem encerrada",
  };
}