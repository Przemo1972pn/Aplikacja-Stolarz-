import { BoardType, CuttingPlan, Part, PlacedPart, Sheet } from "./types";

interface FreeRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Item {
  name: string;
  width: number;
  height: number;
}

const TRIM = 10;

function expand(parts: Part[]): Item[] {
  const items: Item[] = [];
  for (const part of parts) {
    for (let i = 0; i < part.quantity; i += 1) {
      items.push({ name: part.name, width: part.width, height: part.height });
    }
  }
  return items.sort((a, b) => b.width * b.height - a.width * a.height);
}

/**
 * Guillotine packing with best-area-fit placement and horizontal splitting,
 * approximating how a panel saw cuts a sheet.
 */
export function optimizeCutting(parts: Part[], board: BoardType, kerf: number): CuttingPlan {
  const items = expand(parts);
  const sheetWidth = board.width - 2 * TRIM;
  const sheetHeight = board.height - 2 * TRIM;
  const sheets: Sheet[] = [];
  const freeBySheet: FreeRect[][] = [];
  const unplaced: string[] = [];

  for (const item of items) {
    if (item.width > sheetWidth && item.height > sheetWidth) {
      unplaced.push(`${item.name} ${item.width}x${item.height}`);
      continue;
    }

    let placed = false;
    for (let s = 0; s < sheets.length && !placed; s += 1) {
      placed = placeInSheet(item, sheets[s], freeBySheet[s], kerf);
    }

    if (!placed) {
      const sheet: Sheet = { boardId: board.id, width: board.width, height: board.height, parts: [], usedArea: 0 };
      const free: FreeRect[] = [{ x: TRIM, y: TRIM, width: sheetWidth, height: sheetHeight }];
      sheets.push(sheet);
      freeBySheet.push(free);
      if (!placeInSheet(item, sheet, free, kerf)) {
        unplaced.push(`${item.name} ${item.width}x${item.height}`);
        sheets.pop();
        freeBySheet.pop();
      }
    }
  }

  const totalArea = sheets.length * board.width * board.height;
  const usedArea = sheets.reduce((sum, sheet) => sum + sheet.usedArea, 0);
  return {
    sheets,
    unplaced,
    usagePercent: totalArea === 0 ? 0 : Math.round((usedArea / totalArea) * 1000) / 10,
  };
}

function placeInSheet(item: Item, sheet: Sheet, free: FreeRect[], kerf: number): boolean {
  let bestIndex = -1;
  let bestScore = Number.POSITIVE_INFINITY;
  let bestRotated = false;

  free.forEach((rect, index) => {
    for (const rotated of [false, true]) {
      const w = rotated ? item.height : item.width;
      const h = rotated ? item.width : item.height;
      if (w > rect.width || h > rect.height) continue;
      const score = rect.width * rect.height - w * h;
      if (score < bestScore) {
        bestScore = score;
        bestIndex = index;
        bestRotated = rotated;
      }
    }
  });

  if (bestIndex === -1) return false;

  const rect = free[bestIndex];
  const w = bestRotated ? item.height : item.width;
  const h = bestRotated ? item.width : item.height;

  const placedPart: PlacedPart = {
    name: item.name,
    x: rect.x,
    y: rect.y,
    width: w,
    height: h,
    rotated: bestRotated,
  };
  sheet.parts.push(placedPart);
  sheet.usedArea += w * h;

  free.splice(bestIndex, 1);
  const rightWidth = rect.width - w - kerf;
  const bottomHeight = rect.height - h - kerf;
  if (rightWidth > 0) {
    free.push({ x: rect.x + w + kerf, y: rect.y, width: rightWidth, height: h });
  }
  if (bottomHeight > 0) {
    free.push({ x: rect.x, y: rect.y + h + kerf, width: rect.width, height: bottomHeight });
  }
  return true;
}
