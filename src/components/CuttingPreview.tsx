"use client";

import { findBoard } from "@/lib/catalog";
import { CuttingPlan } from "@/lib/types";

interface Props {
  plans: Record<string, CuttingPlan>;
}

const COLORS = ["#f59e0b", "#84cc16", "#38bdf8", "#a78bfa", "#fb7185", "#2dd4bf"];

function colorFor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) % 997;
  return COLORS[hash % COLORS.length];
}

export default function CuttingPreview({ plans }: Props) {
  const entries = Object.entries(plans);
  if (entries.length === 0) return null;

  return (
    <section className="card">
      <h2 className="mb-3 text-lg font-semibold">Plan rozkroju</h2>
      <div className="space-y-6">
        {entries.map(([boardId, plan]) => {
          const board = findBoard(boardId);
          return (
            <div key={boardId}>
              <p className="mb-2 text-sm font-medium">
                {board.name} - {plan.sheets.length} ark., wykorzystanie {plan.usagePercent}%
              </p>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {plan.sheets.map((sheet, index) => (
                  <figure key={index} className="rounded-lg border border-stone-200 p-2">
                    <svg
                      viewBox={`0 0 ${sheet.width} ${sheet.height}`}
                      className="h-auto w-full bg-stone-100"
                      role="img"
                      aria-label={`Arkusz ${index + 1}`}
                    >
                      {sheet.parts.map((part, partIndex) => (
                        <g key={partIndex}>
                          <rect
                            x={part.x}
                            y={part.y}
                            width={part.width}
                            height={part.height}
                            fill={colorFor(part.name)}
                            fillOpacity={0.75}
                            stroke="#44403c"
                            strokeWidth={4}
                          />
                          <text
                            x={part.x + part.width / 2}
                            y={part.y + part.height / 2}
                            fontSize={Math.max(40, Math.min(part.width, part.height) / 6)}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill="#1c1917"
                          >
                            {part.width}x{part.height}
                          </text>
                        </g>
                      ))}
                    </svg>
                    <figcaption className="mt-1 text-xs text-stone-500">
                      Arkusz {index + 1} ({sheet.width}x{sheet.height} mm), formatek: {sheet.parts.length}
                    </figcaption>
                  </figure>
                ))}
              </div>
              {plan.unplaced.length > 0 && (
                <p className="mt-2 text-xs text-red-600">
                  Nie mieści się na arkuszu: {plan.unplaced.join(", ")}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
