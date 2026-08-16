"use client";

import { useEffect, useMemo, useState } from "react";
import CabinetEditor from "@/components/CabinetEditor";
import CuttingPreview from "@/components/CuttingPreview";
import PartsAndHardware from "@/components/PartsAndHardware";
import QuoteSummary from "@/components/QuoteSummary";
import SettingsPanel from "@/components/SettingsPanel";
import { DEFAULT_SETTINGS } from "@/lib/catalog";
import { buildQuote, formatPln } from "@/lib/quote";
import { Cabinet, Settings } from "@/lib/types";

const STORAGE_KEY = "stolarz-projekt-v1";

const DEFAULT_CABINETS: Cabinet[] = [
  {
    id: "d1",
    name: "Szafka dolna 60",
    type: "base",
    width: 600,
    height: 720,
    depth: 560,
    shelves: 1,
    drawers: 0,
    doors: 1,
    quantity: 3,
  },
  {
    id: "d2",
    name: "Komoda szufladowa 60",
    type: "drawers",
    width: 600,
    height: 720,
    depth: 560,
    shelves: 0,
    drawers: 3,
    doors: 0,
    quantity: 1,
  },
  {
    id: "d3",
    name: "Szafka górna 60",
    type: "wall",
    width: 600,
    height: 720,
    depth: 320,
    shelves: 1,
    drawers: 0,
    doors: 1,
    quantity: 4,
  },
];

export default function Page() {
  const [cabinets, setCabinets] = useState<Cabinet[]>(DEFAULT_CABINETS);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [client, setClient] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved) as { cabinets: Cabinet[]; settings: Settings; client: string };
      if (parsed.cabinets) setCabinets(parsed.cabinets);
      if (parsed.settings) setSettings({ ...DEFAULT_SETTINGS, ...parsed.settings });
      if (parsed.client) setClient(parsed.client);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cabinets, settings, client }));
  }, [cabinets, settings, client]);

  const quote = useMemo(() => buildQuote(cabinets, settings), [cabinets, settings]);

  function exportHardwareCsv() {
    const rows = [
      ["Indeks", "Nazwa", "Ilosc", "Jednostka", "Cena jedn.", "Wartosc"],
      ...quote.hardware.map((line) => [
        line.sku,
        line.name,
        String(line.quantity),
        line.unit,
        line.unitPrice.toFixed(2),
        line.total.toFixed(2),
      ]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(";")).join("\n");
    const url = URL.createObjectURL(new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "zamowienie-okuc.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <main className="mx-auto max-w-6xl space-y-4 p-4 md:p-8">
      <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Stolarz - kalkulator wyceny</h1>
          <p className="text-sm text-stone-600">
            Formatki, rozkrój płyt, okucia, robocizna i marża - wycena w kilka minut.
          </p>
        </div>
        <div className="flex items-end gap-2 no-print">
          <div>
            <label className="label" htmlFor="client">
              Klient / projekt
            </label>
            <input
              id="client"
              className="field"
              placeholder="np. Kuchnia Kowalscy"
              value={client}
              onChange={(e) => setClient(e.target.value)}
            />
          </div>
          <button type="button" className="btn-ghost" onClick={exportHardwareCsv}>
            Eksport okuć CSV
          </button>
          <button type="button" className="btn" onClick={() => window.print()}>
            Drukuj ofertę
          </button>
        </div>
      </header>

      {client && <p className="text-sm font-medium text-stone-700">Oferta dla: {client}</p>}

      <div className="rounded-xl bg-amber-700 p-4 text-white">
        <p className="text-sm uppercase tracking-wide text-amber-100">Cena dla klienta (brutto)</p>
        <p className="text-3xl font-bold">{formatPln(quote.priceGross)}</p>
        <p className="text-sm text-amber-100">
          Materiały {formatPln(quote.materialsCost)} · robocizna {formatPln(quote.laborCost)} · zysk{" "}
          {formatPln(quote.margin)}
        </p>
      </div>

      <CabinetEditor cabinets={cabinets} onChange={setCabinets} />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SettingsPanel settings={settings} onChange={setSettings} />
        <QuoteSummary quote={quote} />
      </div>
      <PartsAndHardware parts={quote.parts} hardware={quote.hardware} edgeMeters={quote.edgeMeters} />
      <CuttingPreview plans={quote.cutting} />
    </main>
  );
}
