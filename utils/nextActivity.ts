import { roteiro } from "@/data/roteiro";
import { trip } from "@/data/trip";

export function getNextActivity() {
  const hoje = new Date();

  hoje.setHours(0, 0, 0, 0);

  const inicio = new Date(trip.start);
  inicio.setHours(0, 0, 0, 0);

  const fim = new Date(trip.end);
  fim.setHours(0, 0, 0, 0);

  // Antes da viagem
  if (hoje < inicio) {
    return {
      ...roteiro[0],
      descricao: "Sua viagem começa em breve.",
    };
  }

  // Depois da viagem
  if (hoje > fim) {
    return {
      titulo: "Viagem encerrada",
      data: "",
      horario: "",
      icone: "✔️",
      descricao: "Esperamos que tenham aproveitado cada momento!",
      atividades: [],
    };
  }

  // Durante a viagem
  const indice = Math.floor(
    (hoje.getTime() - inicio.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const dia = roteiro[indice];

  return {
    ...dia,
    descricao:
      dia.atividades.length > 0
        ? dia.atividades[0].titulo
        : "Sem atividades programadas.",
  };
}