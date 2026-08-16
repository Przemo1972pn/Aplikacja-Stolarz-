export type CabinetType = "base" | "wall" | "tall" | "drawers";

export interface Cabinet {
  id: string;
  name: string;
  type: CabinetType;
  width: number;
  height: number;
  depth: number;
  shelves: number;
  drawers: number;
  doors: number;
  quantity: number;
}

export interface Part {
  name: string;
  width: number;
  height: number;
  quantity: number;
  edges: number;
  /** Długość jednej oklejanej krawędzi; domyślnie `width`. */
  edgeLength?: number;
  material: "board" | "front";
}

export interface HardwareLine {
  sku: string;
  name: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface BoardType {
  id: string;
  name: string;
  width: number;
  height: number;
  pricePerSheet: number;
}

export interface Settings {
  boardId: string;
  frontBoardId: string;
  edgePricePerMeter: number;
  kerf: number;
  wastePercent: number;
  hourlyRate: number;
  minutesPerPart: number;
  minutesPerCabinet: number;
  marginPercent: number;
  vatPercent: number;
}

export interface PlacedPart {
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotated: boolean;
}

export interface Sheet {
  boardId: string;
  width: number;
  height: number;
  parts: PlacedPart[];
  usedArea: number;
}

export interface CuttingPlan {
  sheets: Sheet[];
  unplaced: string[];
  usagePercent: number;
}

export interface QuoteCostLine {
  label: string;
  detail: string;
  amount: number;
}

export interface Quote {
  parts: Part[];
  hardware: HardwareLine[];
  cutting: Record<string, CuttingPlan>;
  edgeMeters: number;
  laborHours: number;
  costs: QuoteCostLine[];
  materialsCost: number;
  laborCost: number;
  netCost: number;
  margin: number;
  priceNet: number;
  vat: number;
  priceGross: number;
}
