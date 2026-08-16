import { edgeMeters, projectHardware, projectParts, round2 } from "./cabinet";
import { findBoard } from "./catalog";
import { optimizeCutting } from "./cutting";
import { Cabinet, CuttingPlan, Quote, QuoteCostLine, Settings } from "./types";

export function buildQuote(cabinets: Cabinet[], settings: Settings): Quote {
  const parts = projectParts(cabinets);
  const hardware = projectHardware(cabinets);
  const edges = round2(edgeMeters(parts) * (1 + settings.wastePercent / 100));

  const boardParts = parts.filter((p) => p.material === "board");
  const frontParts = parts.filter((p) => p.material === "front");

  const cutting: Record<string, CuttingPlan> = {};
  const costs: QuoteCostLine[] = [];
  let boardsCost = 0;

  for (const [boardId, group] of [
    [settings.boardId, boardParts],
    [settings.frontBoardId, frontParts],
  ] as const) {
    if (group.length === 0) continue;
    const board = findBoard(boardId);
    const plan = optimizeCutting(group, board, settings.kerf);
    const existing = cutting[boardId];
    cutting[boardId] = existing
      ? {
          sheets: [...existing.sheets, ...plan.sheets],
          unplaced: [...existing.unplaced, ...plan.unplaced],
          usagePercent: plan.usagePercent,
        }
      : plan;
    const cost = plan.sheets.length * board.pricePerSheet;
    boardsCost += cost;
    costs.push({
      label: board.name,
      detail: `${plan.sheets.length} ark. x ${board.pricePerSheet.toFixed(2)} zł (wykorzystanie ${plan.usagePercent}%)`,
      amount: round2(cost),
    });
  }

  const edgeCost = round2(edges * settings.edgePricePerMeter);
  costs.push({
    label: "Obrzeże ABS",
    detail: `${edges.toFixed(1)} mb x ${settings.edgePricePerMeter.toFixed(2)} zł`,
    amount: edgeCost,
  });

  const hardwareCost = round2(hardware.reduce((sum, line) => sum + line.total, 0));
  costs.push({ label: "Okucia", detail: `${hardware.length} pozycji`, amount: hardwareCost });

  const partCount = parts.reduce((sum, p) => sum + p.quantity, 0);
  const cabinetCount = cabinets.reduce((sum, c) => sum + c.quantity, 0);
  const laborHours =
    round2((partCount * settings.minutesPerPart + cabinetCount * settings.minutesPerCabinet) / 60);
  const laborCost = round2(laborHours * settings.hourlyRate);

  const materialsCost = round2(boardsCost + edgeCost + hardwareCost);
  const netCost = round2(materialsCost + laborCost);
  const margin = round2((netCost * settings.marginPercent) / 100);
  const priceNet = round2(netCost + margin);
  const vat = round2((priceNet * settings.vatPercent) / 100);

  return {
    parts,
    hardware,
    cutting,
    edgeMeters: edges,
    laborHours,
    costs,
    materialsCost,
    laborCost,
    netCost,
    margin,
    priceNet,
    vat,
    priceGross: round2(priceNet + vat),
  };
}

export function formatPln(value: number): string {
  return new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(value);
}
