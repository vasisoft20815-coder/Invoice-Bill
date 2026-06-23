"use client";

import React, { useState } from "react";
import { InvoiceData } from "@/types/invoice";

interface Props {
  invoice: InvoiceData;
  onFieldChange: (field: keyof InvoiceData, value: unknown) => void;
  onApplyGst: (gstPct: number) => void;
}

const inputCls =
  "w-full border border-gray-300 rounded px-2 py-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-300 bg-white transition";
const labelCls = "text-sm font-semibold text-slate-700 whitespace-nowrap";

const GST_OPTIONS = [0, 5, 12, 18, 28];

export default function BillingSection({ invoice, onFieldChange, onApplyGst }: Props) {
  const [globalGst, setGlobalGst] = useState<number>(0);

  return (
    <div className="border-b border-gray-200">
      {/* Section Header */}
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{ background: "linear-gradient(90deg, #dbeafe, #eff6ff)" }}
      >
        <h2 className="font-bold text-blue-800 text-sm uppercase tracking-wide">
          🧾 Billing To
        </h2>
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <span className="font-semibold">Invoice No</span>
          <div className="bg-white border border-blue-300 rounded px-3 py-0.5 text-blue-800 font-bold text-base min-w-[60px] text-center shadow-sm">
            {invoice.invoiceNo}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-0 divide-x divide-gray-200">
        {/* Left Column – Customer Details */}
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            <label className={`${labelCls} w-28`}>Customer ID</label>
            <input
              type="text"
              className={inputCls}
              value={invoice.customerId}
              onChange={(e) => onFieldChange("customerId", e.target.value)}
              placeholder="e.g. CUST001"
            />
          </div>

          <div className="flex items-center gap-3">
            <label className={`${labelCls} w-28`}>Full Name</label>
            <input
              type="text"
              className={inputCls}
              value={invoice.fullName}
              onChange={(e) => onFieldChange("fullName", e.target.value)}
              placeholder="Customer full name"
            />
          </div>

          <div className="flex items-start gap-3">
            <label className={`${labelCls} w-28 pt-1`}>Address</label>
            <textarea
              className={`${inputCls} resize-none`}
              rows={3}
              value={invoice.address}
              onChange={(e) => onFieldChange("address", e.target.value)}
              placeholder="Full billing address"
            />
          </div>

          <div className="flex items-start gap-3">
            <label className={`${labelCls} w-28 pt-1`}>GSTIN</label>
            <div className="flex-1 space-y-1">
              <input
                type="text"
                className={inputCls}
                value={invoice.gstin}
                onChange={(e) => onFieldChange("gstin", e.target.value.toUpperCase())}
                placeholder="e.g. 33ABCDE1234F1Z5"
                maxLength={15}
              />
              <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={invoice.gstinOptional}
                  onChange={(e) => onFieldChange("gstinOptional", e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
                <span className="text-blue-700 font-medium">GSTIN optional</span>
                <span className="text-slate-500">(If unchecked, GSTIN becomes required)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column – Invoice Details */}
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            <label className={`${labelCls} w-28`}>Invoice No</label>
            <div className="flex-1 flex gap-1">
              <input
                type="number"
                className={`${inputCls} flex-1`}
                value={invoice.invoiceNo}
                onChange={(e) => onFieldChange("invoiceNo", parseInt(e.target.value) || 1)}
                min={1}
              />
              <button
                className="px-2 py-1 bg-blue-100 hover:bg-blue-200 border border-blue-300 rounded text-blue-700 text-sm transition"
                title="Edit Invoice No"
              >
                ✏️
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <label className={`${labelCls} w-28`}>Invoice Date</label>
            <input
              type="date"
              className={inputCls}
              value={invoice.invoiceDate}
              onChange={(e) => onFieldChange("invoiceDate", e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3">
            <label className={`${labelCls} w-28`}>Mobile</label>
            <input
              type="text"
              className={inputCls}
              value={invoice.mobile}
              onChange={(e) => onFieldChange("mobile", e.target.value)}
              placeholder="+91 XXXXX XXXXX"
              maxLength={15}
            />
          </div>

          <div className="flex items-center gap-3">
            <label className={`${labelCls} w-28`}>Email</label>
            <input
              type="email"
              className={inputCls}
              value={invoice.email}
              onChange={(e) => onFieldChange("email", e.target.value)}
              placeholder="customer@email.com"
            />
          </div>

          <div className="flex items-center gap-3">
            <label className={`${labelCls} w-28`}>GST (%)</label>
            <div className="flex-1 flex gap-2">
              <select
                className={`${inputCls} flex-1`}
                value={globalGst}
                onChange={(e) => setGlobalGst(Number(e.target.value))}
              >
                {GST_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}%
                  </option>
                ))}
              </select>
              <button
                onClick={() => onApplyGst(globalGst)}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded transition shadow"
              >
                Apply to items
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <label className={`${labelCls} w-28`}>Items</label>
            <div className="flex-1 text-xs text-slate-500 italic">
              Manage items in the table below
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
