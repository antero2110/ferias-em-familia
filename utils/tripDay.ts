import { trip } from "@/data/trip";

export function getTripDay() {
  const today = new Date();

  const start = new Date(trip.start);

  start.setHours(0,0,0,0);
  today.setHours(0,0,0,0);

  const diff = Math.floor(
    (today.getTime() - start.getTime()) /
    (1000 * 60 * 60 * 24)
  );

  if (diff < 0) return 0;

  if (diff >= 10) return 10;

  return diff + 1;
}