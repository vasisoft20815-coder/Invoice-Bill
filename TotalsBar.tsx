"use client";

import { formatCurrency } from "@/types/invoice";

interface Props {
  subtotal: number;
  gstTotal: number;
  grandTotal: number;
}

export default function TotalsBar({ subtotal, gstTotal, grandTotal }: Props) {
  return (
    <div
      className="flex items-center justify-between px-4 py-3 gap-4"
      style={{ background: "linear-gradient(90deg, #1e3a8a, #1d4ed8, #1e3a8a)" }}
    >
      <span className="text-white font-bold text-sm uppercase tracking-wide">Totals</span>

      <div className="flex items-center gap-6 ml-auto">
        <div className="flex items-center gap-2">
          <span className="text-blue-200 font-semibold text-sm">Subtotal</span>
          <div className="bg-white/20 border border-white/30 rounded px-3 py-1 text-white font-bold text-sm min-w-[90px] text-right">
            {formatCurrency(subtotal)}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-blue-200 font-semibold text-sm">GST</span>
          <div className="bg-white/20 border border-white/30 rounded px-3 py-1 text-white font-bold text-sm min-w-[90px] text-right">
            {formatCurrency(gstTotal)}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-yellow-300 font-bold text-sm uppercase tracking-wide">Grand Total</span>
          <div className="bg-yellow-400 border border-yellow-300 rounded px-4 py-1 text-blue-900 font-black text-base min-w-[110px] text-right shadow-lg">
            {formatCurrency(grandTotal)}
          </div>
        </div>
      </div>
    </div>
  );
}
