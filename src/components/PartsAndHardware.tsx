"use client";

import { formatPln } from "@/lib/quote";
import { HardwareLine, Part } from "@/lib/types";

interface Props {
  parts: Part[];
  hardware: HardwareLine[];
  edgeMeters: number;
}

export default function PartsAndHardware({ parts, hardware, edgeMeters }: Props) {
  const hardwareTotal = hardware.reduce((sum, line) => sum + line.total, 0);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <section className="card">
        <h2 className="mb-3 text-lg font-semibold">Lista formatek</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-stone-500">
              <th className="pb-2">Element</th>
              <th className="pb-2">Wymiar</th>
              <th className="pb-2 text-right">Szt.</th>
              <th className="pb-2 text-right">Okleina</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part) => (
              <tr key={`${part.name}-${part.width}-${part.height}-${part.edges}`} className="border-t border-stone-100">
                <td className="py-1">{part.name}</td>
                <td className="py-1">
                  {part.width} x {part.height}
                </td>
                <td className="py-1 text-right">{part.quantity}</td>
                <td className="py-1 text-right">{part.edges === 0 ? "-" : `${part.edges} kraw.`}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-xs text-stone-500">Obrzeże łącznie: {edgeMeters.toFixed(1)} mb</p>
      </section>

      <section className="card">
        <h2 className="mb-3 text-lg font-semibold">Zamówienie okuć</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-stone-500">
              <th className="pb-2">Indeks</th>
              <th className="pb-2">Nazwa</th>
              <th className="pb-2 text-right">Ilość</th>
              <th className="pb-2 text-right">Wartość</th>
            </tr>
          </thead>
          <tbody>
            {hardware.map((line) => (
              <tr key={line.sku} className="border-t border-stone-100">
                <td className="py-1 font-mono text-xs">{line.sku}</td>
                <td className="py-1">{line.name}</td>
                <td className="py-1 text-right">
                  {line.quantity} {line.unit}
                </td>
                <td className="py-1 text-right">{formatPln(line.total)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-stone-200 font-medium">
              <td className="py-1" colSpan={3}>
                Razem okucia
              </td>
              <td className="py-1 text-right">{formatPln(hardwareTotal)}</td>
            </tr>
          </tfoot>
        </table>
      </section>
    </div>
  );
}
