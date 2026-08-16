"use client";

import { formatPln } from "@/lib/quote";
import { Quote } from "@/lib/types";

export default function QuoteSummary({ quote }: { quote: Quote }) {
  return (
    <section className="card">
      <h2 className="mb-3 text-lg font-semibold">Wycena</h2>
      <table className="w-full text-sm">
        <tbody>
          {quote.costs.map((line) => (
            <tr key={line.label} className="border-b border-stone-100">
              <td className="py-1">
                <span className="font-medium">{line.label}</span>
                <span className="block text-xs text-stone-500">{line.detail}</span>
              </td>
              <td className="py-1 text-right">{formatPln(line.amount)}</td>
            </tr>
          ))}
          <tr className="border-b border-stone-100">
            <td className="py-1">
              <span className="font-medium">Robocizna</span>
              <span className="block text-xs text-stone-500">{quote.laborHours.toFixed(1)} h</span>
            </td>
            <td className="py-1 text-right">{formatPln(quote.laborCost)}</td>
          </tr>
          <tr className="border-b border-stone-200">
            <td className="py-1 font-medium">Koszt własny</td>
            <td className="py-1 text-right">{formatPln(quote.netCost)}</td>
          </tr>
          <tr className="border-b border-stone-200">
            <td className="py-1 font-medium text-amber-800">Twój zysk (marża)</td>
            <td className="py-1 text-right text-amber-800">{formatPln(quote.margin)}</td>
          </tr>
          <tr className="border-b border-stone-200">
            <td className="py-1">Cena netto</td>
            <td className="py-1 text-right">{formatPln(quote.priceNet)}</td>
          </tr>
          <tr>
            <td className="py-2 text-base font-semibold">Cena brutto</td>
            <td className="py-2 text-right text-base font-semibold">{formatPln(quote.priceGross)}</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
