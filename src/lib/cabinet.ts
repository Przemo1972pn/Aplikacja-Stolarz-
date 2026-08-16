import { BOARD_THICKNESS } from "./catalog";
import { Cabinet, HardwareLine, Part } from "./types";
import { HARDWARE_PRICES } from "./catalog";

const T = BOARD_THICKNESS;
const BACK_GAP = 3;
const FRONT_GAP = 3;

export function cabinetParts(cabinet: Cabinet): Part[] {
  const { width, height, depth, shelves, drawers, doors, quantity } = cabinet;
  const innerWidth = width - 2 * T;
  const parts: Part[] = [
    { name: "Bok", width: depth, height, quantity: 2 * quantity, edges: 1, edgeLength: height, material: "board" },
    { name: "Wieniec dolny", width: innerWidth, height: depth, quantity: quantity, edges: 1, material: "board" },
    { name: "Wieniec górny", width: innerWidth, height: depth, quantity: quantity, edges: 1, material: "board" },
    { name: "Plecy HDF", width: width - BACK_GAP, height: height - BACK_GAP, quantity: quantity, edges: 0, material: "board" },
  ];

  if (shelves > 0) {
    parts.push({
      name: "Półka",
      width: innerWidth - 2,
      height: depth - 20,
      quantity: shelves * quantity,
      edges: 1,
      material: "board",
    });
  }

  if (doors > 0) {
    const frontWidth = Math.round((width - (doors + 1) * FRONT_GAP) / doors);
    parts.push({
      name: "Front drzwiowy",
      width: frontWidth,
      height: height - 2 * FRONT_GAP,
      quantity: doors * quantity,
      edges: 4,
      material: "front",
    });
  }

  if (drawers > 0) {
    const frontHeight = Math.round((height - (drawers + 1) * FRONT_GAP) / drawers);
    parts.push({
      name: "Front szuflady",
      width: width - 2 * FRONT_GAP,
      height: frontHeight,
      quantity: drawers * quantity,
      edges: 4,
      material: "front",
    });
  }

  return parts;
}

export function projectParts(cabinets: Cabinet[]): Part[] {
  const merged = new Map<string, Part>();
  for (const cabinet of cabinets) {
    for (const part of cabinetParts(cabinet)) {
      const key = `${part.name}|${part.width}x${part.height}|${part.material}|${part.edges}`;
      const existing = merged.get(key);
      if (existing) {
        existing.quantity += part.quantity;
      } else {
        merged.set(key, { ...part });
      }
    }
  }
  return Array.from(merged.values());
}

export function edgeMeters(parts: Part[]): number {
  let mm = 0;
  for (const part of parts) {
    if (part.edges === 0) continue;
    const perimeter =
      part.edges >= 4 ? 2 * (part.width + part.height) : part.edges * (part.edgeLength ?? part.width);
    mm += perimeter * part.quantity;
  }
  return mm / 1000;
}

export function projectHardware(cabinets: Cabinet[]): HardwareLine[] {
  const counts = {
    hinge: 0,
    hingePlate: 0,
    drawerSlide: 0,
    handle: 0,
    leg: 0,
    shelfSupport: 0,
    confirmat: 0,
    hangingBracket: 0,
  };

  for (const c of cabinets) {
    const q = c.quantity;
    const hingesPerDoor = c.height > 900 ? 3 : 2;
    counts.hinge += c.doors * hingesPerDoor * q;
    counts.hingePlate += c.doors * hingesPerDoor * q;
    counts.drawerSlide += c.drawers * q;
    counts.handle += (c.doors + c.drawers) * q;
    counts.shelfSupport += c.shelves * 4 * q;
    counts.confirmat += (8 + c.shelves * 4) * q;
    if (c.type === "base" || c.type === "tall") counts.leg += 4 * q;
    if (c.type === "wall") counts.hangingBracket += 2 * q;
  }

  return (Object.keys(counts) as (keyof typeof counts)[])
    .filter((key) => counts[key] > 0)
    .map((key) => {
      const spec = HARDWARE_PRICES[key];
      return {
        sku: spec.sku,
        name: spec.name,
        unit: spec.unit,
        quantity: counts[key],
        unitPrice: spec.unitPrice,
        total: round2(counts[key] * spec.unitPrice),
      };
    });
}

export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}
