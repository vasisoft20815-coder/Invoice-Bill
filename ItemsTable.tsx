"use client";

import React from "react";
import { InvoiceItem, emptyItem, formatCurrency } from "@/types/invoice";

interface Props {
  items: InvoiceItem[];
  onChange: (items: InvoiceItem[]) => void;
}

const GST_OPTIONS = [0, 5, 12, 18, 28];

export default function ItemsTable({ items, onChange }: Props) {
  const handleChange = (
    index: number,
    field: keyof InvoiceItem,
    value: string | number
  ) => {
    const updated = items.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    onChange(updated);
  };

  const addRow = () => onChange([...items, emptyItem()]);

  const removeRow = (index: number) => {
    if (items.length === 1) {
      onChange([emptyItem()]);
    } else {
      onChange(items.filter((_, i) => i !== index));
    }
  };

  const cleanEmpty = () => {
    const filled = items.filter(
      (it) =>
        it.itemName.trim() ||
        parseFloat(String(it.qty)) > 0 ||
        parseFloat(String(it.price)) > 0
    );
    onChange(filled.length > 0 ? filled : [emptyItem()]);
  };

  return (
    <div className="border-b border-gray-200">
      {/* Table Controls */}
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{ background: "linear-gradient(90deg, #dbeafe, #eff6ff)" }}
      >
        <h3 className="font-bold text-blue-800 text-sm uppercase tracking-wide">
          📦 Items
        </h3>
        <div className="flex gap-2">
          <button
            onClick={addRow}
            className="flex items-center gap-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded shadow transition"
          >
            <span className="text-base leading-none">+</span> Add Row
          </button>
          <button
            onClick={cleanEmpty}
            className="px-3 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold rounded transition"
          >
            Clean Empty
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: "linear-gradient(90deg, #1e40af, #2563eb)" }}>
              <th className="text-white text-center py-2 px-2 w-10">S.N</th>
              <th className="text-white text-left py-2 px-2">Item Name</th>
              <th className="text-white text-center py-2 px-2 w-24">Qty</th>
              <th className="text-white text-center py-2 px-2 w-28">Price (₹)</th>
              <th className="text-white text-center py-2 px-2 w-24">GST (%)</th>
              <th className="text-white text-right py-2 px-2 w-28">Amount (₹)</th>
              <th className="text-white text-center py-2 px-2 w-10"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr
                key={item.id}
                className={`border-b border-gray-100 ${
                  idx % 2 === 0 ? "bg-white" : "bg-blue-50"
                } hover:bg-yellow-50 transition`}
              >
                <td className="text-center py-1.5 px-2 text-slate-500 font-medium text-xs">
                  {idx + 1}
                </td>
                <td className="py-1.5 px-2">
                  <input
                    type="text"
                    className="w-full border border-gray-200 rounded px-2 py-1 text-sm focus:border-blue-400 focus:ring-1 focus:ring-blue-200 bg-white"
                    value={item.itemName}
                    onChange={(e) => handleChange(idx, "itemName", e.target.value)}
                    placeholder="Enter item name / description"
                  />
                </td>
                <td className="py-1.5 px-2">
                  <input
                    type="number"
                    className="w-full border border-gray-200 rounded px-2 py-1 text-sm text-center focus:border-blue-400 focus:ring-1 focus:ring-blue-200 bg-white"
                    value={item.qty}
                    onChange={(e) => handleChange(idx, "qty", e.target.value)}
                    placeholder="0"
                    min="0"
                    step="0.01"
                  />
                </td>
                <td className="py-1.5 px-2">
                  <input
                    type="number"
                    className="w-full border border-gray-200 rounded px-2 py-1 text-sm text-right focus:border-blue-400 focus:ring-1 focus:ring-blue-200 bg-white"
                    value={item.price}
                    onChange={(e) => handleChange(idx, "price", e.target.value)}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                  />
                </td>
                <td className="py-1.5 px-2">
                  <select
                    className="w-full border border-gray-200 rounded px-1 py-1 text-sm text-center focus:border-blue-400 focus:ring-1 focus:ring-blue-200 bg-white"
                    value={item.gstPct}
                    onChange={(e) => handleChange(idx, "gstPct", Number(e.target.value))}
                  >
                    {GST_OPTIONS.map((g) => (
                      <option key={g} value={g}>
                        {g}%
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-1.5 px-2 text-right font-semibold text-blue-800">
                  {formatCurrency(item.amount)}
                </td>
                <td className="py-1.5 px-2 text-center">
                  <button
                    onClick={() => removeRow(idx)}
                    className="w-6 h-6 flex items-center justify-center bg-red-100 hover:bg-red-200 text-red-600 rounded text-xs transition"
                    title="Remove row"
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
