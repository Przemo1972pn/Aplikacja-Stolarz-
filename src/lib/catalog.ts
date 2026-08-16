import { BoardType, Settings } from "./types";

export const BOARDS: BoardType[] = [
  { id: "plyta-18-bialy", name: "Płyta wiórowa 18 mm - biały", width: 2800, height: 2070, pricePerSheet: 210 },
  { id: "plyta-18-dab", name: "Płyta wiórowa 18 mm - dąb", width: 2800, height: 2070, pricePerSheet: 265 },
  { id: "mdf-18-lakier", name: "MDF lakierowany 18 mm", width: 2800, height: 2070, pricePerSheet: 640 },
  { id: "sklejka-18", name: "Sklejka brzozowa 18 mm", width: 2500, height: 1250, pricePerSheet: 420 },
];

export const HARDWARE_PRICES = {
  hinge: { sku: "OK-ZAW", name: "Zawias puszkowy z cichym domykiem", unit: "szt.", unitPrice: 9.5 },
  hingePlate: { sku: "OK-PRO", name: "Prowadnik zawiasu", unit: "szt.", unitPrice: 2.2 },
  drawerSlide: { sku: "OK-PRS", name: "Prowadnica kryta z pełnym wysuwem", unit: "kpl.", unitPrice: 48 },
  handle: { sku: "OK-UCH", name: "Uchwyt meblowy", unit: "szt.", unitPrice: 14 },
  leg: { sku: "OK-NOG", name: "Noga regulowana 100 mm", unit: "szt.", unitPrice: 3.4 },
  shelfSupport: { sku: "OK-POD", name: "Podpórka półki", unit: "szt.", unitPrice: 0.6 },
  confirmat: { sku: "OK-KON", name: "Konfirmat 7x50", unit: "szt.", unitPrice: 0.35 },
  hangingBracket: { sku: "OK-ZAW-SZ", name: "Zawieszka szafki górnej", unit: "szt.", unitPrice: 6.5 },
} as const;

export const DEFAULT_SETTINGS: Settings = {
  boardId: "plyta-18-bialy",
  frontBoardId: "plyta-18-dab",
  edgePricePerMeter: 2.4,
  kerf: 4,
  wastePercent: 5,
  hourlyRate: 120,
  minutesPerPart: 6,
  minutesPerCabinet: 45,
  marginPercent: 25,
  vatPercent: 23,
};

export const BOARD_THICKNESS = 18;

export function findBoard(id: string): BoardType {
  return BOARDS.find((b) => b.id === id) ?? BOARDS[0];
}
