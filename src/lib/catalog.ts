import type { VehicleType } from "./types";

export const MAKES: { make: string; type: VehicleType }[] = [
  { make: "Toyota Camry", type: "sedan" },
  { make: "Honda Accord", type: "sedan" },
  { make: "Nissan Altima", type: "sedan" },
  { make: "Tesla Model 3", type: "sedan" },
  { make: "BMW 330i", type: "sedan" },
  { make: "Hyundai Sonata", type: "sedan" },
  { make: "Honda CR-V", type: "suv" },
  { make: "Toyota RAV4", type: "suv" },
  { make: "Tesla Model Y", type: "suv" },
  { make: "Chevy Tahoe", type: "suv" },
  { make: "Ford Explorer", type: "suv" },
  { make: "Jeep Wrangler", type: "suv" },
  { make: "Kia Telluride", type: "suv" },
  { make: "Mercedes GLC", type: "suv" },
  { make: "BMW X3", type: "suv" },
  { make: "Ford F-150", type: "truck" },
  { make: "Ram 1500", type: "truck" },
  { make: "Chevy Silverado", type: "truck" },
  { make: "Toyota Tacoma", type: "truck" },
  { make: "Ford Transit", type: "van" },
  { make: "Mercedes Sprinter", type: "van" },
  { make: "Honda Odyssey", type: "van" },
  { make: "Harley Softail", type: "motorcycle" },
  { make: "Yamaha MT-07", type: "motorcycle" },
  { make: "Miami-Dade Transit", type: "bus" },
];

export const COLORS: { hex: string; name: string }[] = [
  { hex: "#dfe4ea", name: "White" },
  { hex: "#1c1f24", name: "Black" },
  { hex: "#8b939c", name: "Silver" },
  { hex: "#5b6168", name: "Gray" },
  { hex: "#1e3a5f", name: "Navy" },
  { hex: "#8b2e2e", name: "Red" },
  { hex: "#1f4e79", name: "Blue" },
  { hex: "#2c4a3e", name: "Green" },
  { hex: "#6b542e", name: "Bronze" },
  { hex: "#cfc6b6", name: "Pearl" },
  { hex: "#2a2f38", name: "Graphite" },
];

const LETTERS = "ABCDEFGHJKLMNPRSTUVWXYZ";
const NUMS = "0123456789";

function pick<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

function ch(s: string) {
  return s[Math.floor(Math.random() * s.length)]!;
}

export function randomPlate() {
  // Florida-style ABC D12
  return `${ch(LETTERS)}${ch(LETTERS)}${ch(LETTERS)}${ch(NUMS)}${ch(LETTERS)}${ch(NUMS)}${ch(NUMS)}`;
}

export function randomVehicle() {
  const { make, type } = pick(MAKES);
  const { hex, name } = pick(COLORS);
  return { make, type, color: hex, colorName: name, plate: randomPlate() };
}

export const SEED_HOTLIST_PLATES = ["7KND92A", "BRK4412", "FLP9021"] as const;
export const SEED_KNOWN_PLATES = [
  { plate: "MIA4ELM", label: "Elena — 214 Palmetto" },
  { plate: "CTR2201", label: "HOA patrol" },
  { plate: "PALM88R", label: "Rivera — 88 Marlin" },
  { plate: "JAY9BAY", label: "Jay — 12 Harbor" },
] as const;
