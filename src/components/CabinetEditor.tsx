"use client";

import { Cabinet, CabinetType } from "@/lib/types";

const TYPE_LABELS: Record<CabinetType, string> = {
  base: "Szafka dolna",
  wall: "Szafka górna",
  tall: "Słupek",
  drawers: "Komoda szufladowa",
};

interface Props {
  cabinets: Cabinet[];
  onChange: (cabinets: Cabinet[]) => void;
}

const NUMERIC_FIELDS = ["width", "height", "depth", "shelves", "drawers", "doors", "quantity"] as const;

export default function CabinetEditor({ cabinets, onChange }: Props) {
  function update(id: string, patch: Partial<Cabinet>) {
    onChange(cabinets.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }

  function addCabinet() {
    onChange([
      ...cabinets,
      {
        id: crypto.randomUUID(),
        name: `Szafka ${cabinets.length + 1}`,
        type: "base",
        width: 600,
        height: 720,
        depth: 560,
        shelves: 1,
        drawers: 0,
        doors: 1,
        quantity: 1,
      },
    ]);
  }

  return (
    <section className="card">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Elementy zabudowy</h2>
        <button type="button" className="btn no-print" onClick={addCabinet}>
          + Dodaj szafkę
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-stone-500">
              <th className="pb-2">Nazwa</th>
              <th className="pb-2">Typ</th>
              <th className="pb-2">Szer.</th>
              <th className="pb-2">Wys.</th>
              <th className="pb-2">Głęb.</th>
              <th className="pb-2">Półki</th>
              <th className="pb-2">Szuflady</th>
              <th className="pb-2">Fronty</th>
              <th className="pb-2">Ilość</th>
              <th className="pb-2 no-print" />
            </tr>
          </thead>
          <tbody>
            {cabinets.map((cabinet) => (
              <tr key={cabinet.id} className="border-t border-stone-100">
                <td className="py-2 pr-2">
                  <input
                    className="field"
                    value={cabinet.name}
                    onChange={(e) => update(cabinet.id, { name: e.target.value })}
                  />
                </td>
                <td className="py-2 pr-2">
                  <select
                    className="field"
                    value={cabinet.type}
                    onChange={(e) => update(cabinet.id, { type: e.target.value as CabinetType })}
                  >
                    {(Object.keys(TYPE_LABELS) as CabinetType[]).map((type) => (
                      <option key={type} value={type}>
                        {TYPE_LABELS[type]}
                      </option>
                    ))}
                  </select>
                </td>
                {NUMERIC_FIELDS.map((field) => (
                  <td key={field} className="py-2 pr-2">
                    <input
                      type="number"
                      min={0}
                      className="field w-20"
                      value={cabinet[field]}
                      onChange={(e) => update(cabinet.id, { [field]: Number(e.target.value) || 0 })}
                    />
                  </td>
                ))}
                <td className="py-2 no-print">
                  <button
                    type="button"
                    className="text-xs text-stone-400 hover:text-red-600"
                    onClick={() => onChange(cabinets.filter((c) => c.id !== cabinet.id))}
                  >
                    Usuń
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-stone-500">Wymiary w milimetrach, korpus liczony z płyty 18 mm.</p>
    </section>
  );
}
