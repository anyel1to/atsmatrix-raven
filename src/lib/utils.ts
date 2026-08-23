import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normalizePlate(plate: string) {
  return plate.replace(/[^A-Z0-9]/gi, "").toUpperCase();
}

export function formatPlate(plate: string) {
  const p = normalizePlate(plate);
  if (p.length === 6) return `${p.slice(0, 3)} ${p.slice(3)}`;
  if (p.length === 7) return `${p.slice(0, 3)} ${p.slice(3)}`;
  return plate.toUpperCase();
}
