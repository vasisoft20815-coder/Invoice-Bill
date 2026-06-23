"use client";

import React, { useState } from "react";
import { InvoiceData, formatCurrency, formatDisplayDate } from "@/types/invoice";

interface Props {
  invoices: InvoiceData[];
  onClose: () => void;
  onView: (inv: InvoiceData) => void;
  onDelete: (id: number) => void;
}

export default function AllReportsModal({ invoices, onClose, onView, onDelete }: Props) {
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const filtered = invoices.filter(
    (inv) =>
      String(inv.invoiceNo).includes(search) ||
      inv.fullName.toLowerCase().includes(search.toLowerCase()) ||
      inv.customerId.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = invoices.reduce(
    (sum, inv) => sum + (parseFloat(String(inv.grandTotal)) || 0),
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden border border-blue-200">
        {/* Modal Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ background: "linear-gradient(135deg, #1e40af, #2563eb)" }}
        >
          <div>
            <h2 className="text-white font-bold text-xl">📊 All Invoice Reports</h2>
            <p className="text-blue-200 text-xs mt-0.5">Siva Enterprises – Complete Invoice History</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center bg-white/20 hover:bg-white/30 text-white rounded-full text-lg font-bold transition"
          >
            ×
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 px-6 py-3 bg-blue-50 border-b border-blue-200">
          <div className="text-center">
            <div className="text-2xl font-black text-blue-700">{invoices.length}</div>
            <div className="text-xs text-slate-500 font-medium">Total Invoices</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-green-700">{formatCurrency(totalRevenue)}</div>
            <div className="text-xs text-slate-500 font-medium">Total Revenue</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-purple-700">
              {invoices.length > 0
                ? formatCurrency(totalRevenue / invoices.length)
                : "₹0.00"}
            </div>
            <div className="text-xs text-slate-500 font-medium">Avg. Invoice Value</div>
          </div>
        </div>

        {/* Search */}
        <div className="px-6 py-3 bg-white border-b border-gray-100">
          <input
            type="text"
            placeholder="🔍 Search by Invoice No, Customer Name, or ID..."
            className="w-full border border-blue-200 rounded-lg px-4 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400">
              <div className="text-5xl mb-3">📭</div>
              <p className="text-lg font-semibold">No invoices found</p>
              <p className="text-sm">Create your first invoice to get started.</p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="sticky top-0 z-10">
                <tr style={{ background: "linear-gradient(90deg, #1e3a8a, #1d4ed8)" }}>
                  <th className="text-white text-center py-2.5 px-3 font-semibold">Inv #</th>
                  <th className="text-white text-left py-2.5 px-3 font-semibold">Date</th>
                  <th className="text-white text-left py-2.5 px-3 font-semibold">Cust. ID</th>
                  <th className="text-white text-left py-2.5 px-3 font-semibold">Customer Name</th>
                  <th className="text-white text-left py-2.5 px-3 font-semibold">Mobile</th>
                  <th className="text-white text-right py-2.5 px-3 font-semibold">Subtotal</th>
                  <th className="text-white text-right py-2.5 px-3 font-semibold">GST</th>
                  <th className="text-white text-right py-2.5 px-3 font-semibold">Grand Total</th>
                  <th className="text-white text-center py-2.5 px-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((inv, idx) => (
                  <tr
                    key={inv.id}
                    className={`border-b border-gray-100 ${
                      idx % 2 === 0 ? "bg-white" : "bg-slate-50"
                    } hover:bg-blue-50 transition`}
                  >
                    <td className="py-2 px-3 text-center font-bold text-blue-700">
                      #{inv.invoiceNo}
                    </td>
                    <td className="py-2 px-3 text-slate-600">
                      {formatDisplayDate(inv.invoiceDate)}
                    </td>
                    <td className="py-2 px-3 text-slate-600 font-mono text-xs">
                      {inv.customerId}
                    </td>
                    <td className="py-2 px-3 font-medium text-slate-800">{inv.fullName}</td>
                    <td className="py-2 px-3 text-slate-600">{inv.mobile || "—"}</td>
                    <td className="py-2 px-3 text-right text-slate-700">
                      {formatCurrency(inv.subtotal)}
                    </td>
                    <td className="py-2 px-3 text-right text-orange-600">
                      {formatCurrency(inv.gstTotal)}
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-green-700">
                      {formatCurrency(inv.grandTotal)}
                    </td>
                    <td className="py-2 px-3">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => onView(inv)}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded font-medium transition"
                        >
                          View
                        </button>
                        {confirmId === inv.id ? (
                          <>
                            <button
                              onClick={() => {
                                if (inv.id) onDelete(inv.id);
                                setConfirmId(null);
                              }}
                              className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded font-medium transition"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setConfirmId(null)}
                              className="px-2 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded font-medium transition"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => setConfirmId(inv.id ?? null)}
                            className="px-2.5 py-1 bg-red-100 hover:bg-red-200 text-red-700 text-xs rounded font-medium transition"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
              {/* Footer totals */}
              <tfoot>
                <tr style={{ background: "linear-gradient(90deg, #1e3a8a, #1d4ed8)" }}>
                  <td colSpan={5} className="py-2.5 px-3 text-white font-bold text-right">
                    TOTALS ({filtered.length} invoices)
                  </td>
                  <td className="py-2.5 px-3 text-right text-white font-bold">
                    {formatCurrency(
                      filtered.reduce((s, i) => s + (parseFloat(String(i.subtotal)) || 0), 0)
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right text-yellow-300 font-bold">
                    {formatCurrency(
                      filtered.reduce((s, i) => s + (parseFloat(String(i.gstTotal)) || 0), 0)
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right text-yellow-300 font-black text-base">
                    {formatCurrency(
                      filtered.reduce((s, i) => s + (parseFloat(String(i.grandTotal)) || 0), 0)
                    )}
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
