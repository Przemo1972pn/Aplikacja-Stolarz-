"use client";

import { BOARDS } from "@/lib/catalog";
import { Settings } from "@/lib/types";

interface Props {
  settings: Settings;
  onChange: (settings: Settings) => void;
}

const NUMBER_FIELDS: { key: keyof Settings; label: string; step?: number }[] = [
  { key: "edgePricePerMeter", label: "Obrzeże zł/mb", step: 0.1 },
  { key: "kerf", label: "Rzaz piły (mm)" },
  { key: "wastePercent", label: "Zapas materiału %" },
  { key: "hourlyRate", label: "Stawka zł/h" },
  { key: "minutesPerPart", label: "Minut na formatkę" },
  { key: "minutesPerCabinet", label: "Minut na szafkę" },
  { key: "marginPercent", label: "Marża %" },
  { key: "vatPercent", label: "VAT %" },
];

export default function SettingsPanel({ settings, onChange }: Props) {
  return (
    <section className="card">
      <h2 className="mb-3 text-lg font-semibold">Materiały i stawki</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="board">
            Płyta korpusowa
          </label>
          <select
            id="board"
            className="field"
            value={settings.boardId}
            onChange={(e) => onChange({ ...settings, boardId: e.target.value })}
          >
            {BOARDS.map((board) => (
              <option key={board.id} value={board.id}>
                {board.name} - {board.pricePerSheet} zł
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="front">
            Płyta na fronty
          </label>
          <select
            id="front"
            className="field"
            value={settings.frontBoardId}
            onChange={(e) => onChange({ ...settings, frontBoardId: e.target.value })}
          >
            {BOARDS.map((board) => (
              <option key={board.id} value={board.id}>
                {board.name} - {board.pricePerSheet} zł
              </option>
            ))}
          </select>
        </div>
        {NUMBER_FIELDS.map(({ key, label, step }) => (
          <div key={key}>
            <label className="label" htmlFor={key}>
              {label}
            </label>
            <input
              id={key}
              type="number"
              step={step ?? 1}
              min={0}
              className="field"
              value={settings[key] as number}
              onChange={(e) => onChange({ ...settings, [key]: Number(e.target.value) || 0 })}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
