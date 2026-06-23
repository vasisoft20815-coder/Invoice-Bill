"use client";

import React, { useRef } from "react";
import { InvoiceData, InvoiceItem, formatCurrency, formatDisplayDate } from "@/types/invoice";

interface Props {
  invoice: InvoiceData;
  onClose: () => void;
}

const numWord = (n: number): string => {
  if (n === 0) return "Zero";
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
    "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
    "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const convert = (num: number): string => {
    if (num < 20) return ones[num];
    if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 ? " " + ones[num % 10] : "");
    if (num < 1000) return ones[Math.floor(num / 100)] + " Hundred" + (num % 100 ? " " + convert(num % 100) : "");
    if (num < 100000) return convert(Math.floor(num / 1000)) + " Thousand" + (num % 1000 ? " " + convert(num % 1000) : "");
    if (num < 10000000) return convert(Math.floor(num / 100000)) + " Lakh" + (num % 100000 ? " " + convert(num % 100000) : "");
    return convert(Math.floor(num / 10000000)) + " Crore" + (num % 10000000 ? " " + convert(num % 10000000) : "");
  };
  const rupees = Math.floor(n);
  const paise = Math.round((n - rupees) * 100);
  let result = convert(rupees) + " Rupees";
  if (paise > 0) result += " and " + convert(paise) + " Paise";
  return result + " Only";
};

export default function PrintPreviewModal({ invoice, onClose }: Props) {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const content = printRef.current?.innerHTML;
    if (!content) return;
    const win = window.open("", "_blank", "width=900,height=700");
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice #${invoice.invoiceNo} – Siva Enterprises</title>
          <meta charset="UTF-8" />
          <style>
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              background: white;
              color: #1e293b;
              font-size: 13px;
            }
            .invoice-wrapper {
              width: 210mm;
              min-height: 297mm;
              margin: 0 auto;
              padding: 12mm 14mm;
              background: white;
            }
            @media print {
              body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
              .invoice-wrapper { padding: 10mm 12mm; }
              @page { size: A4; margin: 0; }
            }
          </style>
        </head>
        <body onload="window.print()">
          <div class="invoice-wrapper">${content}</div>
        </body>
      </html>
    `);
    win.document.close();
  };

  const validItems = invoice.items.filter(
    (it: InvoiceItem) =>
      it.itemName.trim() || parseFloat(String(it.qty)) > 0
  );

  const amountInWords = numWord(parseFloat(String(invoice.grandTotal)) || 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] flex flex-col overflow-hidden border border-blue-200">
        {/* Modal Controls */}
        <div
          className="flex items-center justify-between px-6 py-3 no-print"
          style={{ background: "linear-gradient(135deg, #1e40af, #2563eb)" }}
        >
          <h2 className="text-white font-bold text-lg flex items-center gap-2">
            🖨️ Print Preview — Invoice #{invoice.invoiceNo}
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-5 py-2 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg shadow transition text-sm"
            >
              🖨️ Print Invoice
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center bg-white/20 hover:bg-white/30 text-white rounded-full text-lg font-bold transition"
            >
              ×
            </button>
          </div>
        </div>

        {/* Scrollable Invoice Preview */}
        <div className="flex-1 overflow-auto bg-gray-200 p-6">
          <div
            ref={printRef}
            style={{
              width: "794px",
              minHeight: "1123px",
              margin: "0 auto",
              background: "white",
              boxShadow: "0 4px 32px rgba(0,0,0,0.15)",
              fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              fontSize: "13px",
              color: "#1e293b",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            {/* ── TOP BANNER ── */}
            <div
              style={{
                background: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 60%, #2563eb 100%)",
                padding: "20px 28px 14px",
                position: "relative",
              }}
            >
              {/* Decorative circles */}
              <div style={{
                position: "absolute", right: 20, top: 10,
                width: 80, height: 80,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.05)",
                border: "2px solid rgba(255,255,255,0.1)"
              }} />
              <div style={{
                position: "absolute", right: 60, top: 30,
                width: 40, height: 40,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.06)",
              }} />

              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                {/* Company Info */}
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 56, height: 56,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 900, fontSize: 26, color: "#1e3a8a",
                    border: "3px solid rgba(255,255,255,0.3)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                    flexShrink: 0,
                  }}>
                    S
                  </div>
                  <div>
                    <div style={{ color: "white", fontWeight: 900, fontSize: 26, letterSpacing: "1px" }}>
                      Siva Enterprises
                    </div>
                    <div style={{ color: "#bfdbfe", fontSize: 11, marginTop: 2 }}>
                      GST Registered Business | Est. 2015
                    </div>
                    <div style={{ color: "#93c5fd", fontSize: 11, marginTop: 1 }}>
                      📍 No. 12, Gandhi Street, T. Nagar, Chennai – 600017, Tamil Nadu
                    </div>
                    <div style={{ color: "#93c5fd", fontSize: 11 }}>
                      📞 +91 98765 43210 &nbsp;|&nbsp; ✉️ siva@sivaenterprises.in &nbsp;|&nbsp; GSTIN: 33ABCDE1234F1Z5
                    </div>
                  </div>
                </div>

                {/* TAX INVOICE label */}
                <div style={{ textAlign: "right" }}>
                  <div style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderRadius: 8,
                    padding: "8px 18px",
                    color: "white",
                    fontWeight: 900,
                    fontSize: 16,
                    letterSpacing: "3px",
                    textTransform: "uppercase",
                  }}>
                    TAX INVOICE
                  </div>
                  <div style={{ color: "#bfdbfe", fontSize: 11, marginTop: 6 }}>
                    Original for Recipient
                  </div>
                </div>
              </div>
            </div>

            {/* ── INVOICE META STRIP ── */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              background: "#1e40af",
              padding: "8px 28px",
              gap: 0,
            }}>
              <div style={{ color: "#bfdbfe", fontSize: 12 }}>
                <span style={{ color: "#93c5fd" }}>Invoice No: </span>
                <span style={{ color: "white", fontWeight: 700, fontSize: 14 }}>#{invoice.invoiceNo}</span>
              </div>
              <div style={{ color: "#bfdbfe", fontSize: 12, textAlign: "center" }}>
                <span style={{ color: "#93c5fd" }}>Date: </span>
                <span style={{ color: "white", fontWeight: 700 }}>{formatDisplayDate(invoice.invoiceDate)}</span>
              </div>
              <div style={{ color: "#bfdbfe", fontSize: 12, textAlign: "right" }}>
                <span style={{ color: "#93c5fd" }}>Cust. ID: </span>
                <span style={{ color: "white", fontWeight: 700 }}>{invoice.customerId || "—"}</span>
              </div>
            </div>

            {/* ── BILL TO / SHIP TO ── */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 0,
              padding: "16px 28px",
              borderBottom: "2px solid #e2e8f0",
              background: "#f8fafc",
            }}>
              {/* Bill To */}
              <div style={{ borderRight: "1px solid #e2e8f0", paddingRight: 20 }}>
                <div style={{
                  fontWeight: 800, fontSize: 11, color: "#1e40af",
                  textTransform: "uppercase", letterSpacing: "2px",
                  marginBottom: 8, display: "flex", alignItems: "center", gap: 6
                }}>
                  <div style={{
                    width: 4, height: 14, background: "#1d4ed8", borderRadius: 2
                  }} />
                  Bill To
                </div>
                <div style={{ fontWeight: 800, fontSize: 15, color: "#0f172a", marginBottom: 3 }}>
                  {invoice.fullName || "—"}
                </div>
                <div style={{ color: "#475569", fontSize: 12, lineHeight: "1.6", marginBottom: 3 }}>
                  {invoice.address || "—"}
                </div>
                {invoice.mobile && (
                  <div style={{ color: "#64748b", fontSize: 12 }}>📞 {invoice.mobile}</div>
                )}
                {invoice.email && (
                  <div style={{ color: "#64748b", fontSize: 12 }}>✉️ {invoice.email}</div>
                )}
                {invoice.gstin && (
                  <div style={{ color: "#64748b", fontSize: 12, marginTop: 2 }}>
                    <span style={{ fontWeight: 600 }}>GSTIN:</span> {invoice.gstin}
                  </div>
                )}
              </div>

              {/* Invoice Summary right side */}
              <div style={{ paddingLeft: 20 }}>
                <div style={{
                  fontWeight: 800, fontSize: 11, color: "#1e40af",
                  textTransform: "uppercase", letterSpacing: "2px",
                  marginBottom: 8, display: "flex", alignItems: "center", gap: 6
                }}>
                  <div style={{ width: 4, height: 14, background: "#1d4ed8", borderRadius: 2 }} />
                  Invoice Details
                </div>
                <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
                  <tbody>
                    {[
                      ["Invoice Number", `#${invoice.invoiceNo}`],
                      ["Invoice Date", formatDisplayDate(invoice.invoiceDate)],
                      ["Payment Terms", "Due on Receipt"],
                      ["Place of Supply", "Tamil Nadu (33)"],
                    ].map(([label, val]) => (
                      <tr key={label}>
                        <td style={{ color: "#64748b", padding: "2px 0", fontWeight: 600 }}>{label}</td>
                        <td style={{ color: "#0f172a", padding: "2px 0 2px 8px", fontWeight: 700, textAlign: "right" }}>{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ── ITEMS TABLE ── */}
            <div style={{ padding: "0 0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{
                    background: "linear-gradient(90deg, #1e3a8a, #1d4ed8)",
                  }}>
                    {["S.N", "Item Description", "HSN/SAC", "Qty", "Unit Price (₹)", "GST %", "GST Amt (₹)", "Amount (₹)"].map((h, i) => (
                      <th key={i} style={{
                        color: "white",
                        padding: "9px 10px",
                        fontWeight: 700,
                        fontSize: 11,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        textAlign: i === 0 ? "center" : i >= 3 ? "right" : "left",
                        whiteSpace: "nowrap",
                      }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {validItems.map((item: InvoiceItem, idx: number) => {
                    const qty = parseFloat(String(item.qty)) || 0;
                    const price = parseFloat(String(item.price)) || 0;
                    const gstPct = parseFloat(String(item.gstPct)) || 0;
                    const base = qty * price;
                    const gstAmt = (base * gstPct) / 100;
                    return (
                      <tr key={item.id} style={{
                        background: idx % 2 === 0 ? "white" : "#f1f5f9",
                        borderBottom: "1px solid #e2e8f0",
                      }}>
                        <td style={{ textAlign: "center", padding: "8px 10px", color: "#64748b", fontWeight: 600, fontSize: 12 }}>
                          {idx + 1}
                        </td>
                        <td style={{ padding: "8px 10px", fontWeight: 600, color: "#1e293b", fontSize: 12 }}>
                          {item.itemName || "—"}
                        </td>
                        <td style={{ padding: "8px 10px", color: "#64748b", fontSize: 11, textAlign: "left" }}>
                          —
                        </td>
                        <td style={{ textAlign: "right", padding: "8px 10px", color: "#334155", fontSize: 12 }}>
                          {qty}
                        </td>
                        <td style={{ textAlign: "right", padding: "8px 10px", color: "#334155", fontSize: 12 }}>
                          {formatCurrency(price)}
                        </td>
                        <td style={{ textAlign: "right", padding: "8px 10px", color: "#334155", fontSize: 12 }}>
                          {gstPct}%
                        </td>
                        <td style={{ textAlign: "right", padding: "8px 10px", color: "#b45309", fontSize: 12, fontWeight: 600 }}>
                          {formatCurrency(gstAmt)}
                        </td>
                        <td style={{ textAlign: "right", padding: "8px 10px", color: "#1e3a8a", fontWeight: 700, fontSize: 12 }}>
                          {formatCurrency(item.amount)}
                        </td>
                      </tr>
                    );
                  })}
                  {/* Empty rows for aesthetics */}
                  {validItems.length < 5 && Array.from({ length: 5 - validItems.length }).map((_, i) => (
                    <tr key={`empty-${i}`} style={{ background: validItems.length % 2 === 0 ? (i % 2 === 0 ? "white" : "#f1f5f9") : (i % 2 === 0 ? "#f1f5f9" : "white") }}>
                      <td style={{ padding: "8px 10px", borderBottom: "1px solid #e2e8f0" }}>&nbsp;</td>
                      <td style={{ padding: "8px 10px", borderBottom: "1px solid #e2e8f0" }}></td>
                      <td style={{ padding: "8px 10px", borderBottom: "1px solid #e2e8f0" }}></td>
                      <td style={{ padding: "8px 10px", borderBottom: "1px solid #e2e8f0" }}></td>
                      <td style={{ padding: "8px 10px", borderBottom: "1px solid #e2e8f0" }}></td>
                      <td style={{ padding: "8px 10px", borderBottom: "1px solid #e2e8f0" }}></td>
                      <td style={{ padding: "8px 10px", borderBottom: "1px solid #e2e8f0" }}></td>
                      <td style={{ padding: "8px 10px", borderBottom: "1px solid #e2e8f0" }}></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ── TOTALS SECTION ── */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 280px",
              gap: 0,
              borderTop: "2px solid #1d4ed8",
              marginTop: 0,
            }}>
              {/* Left – Amount in words + Notes */}
              <div style={{
                padding: "16px 20px",
                background: "#f8fafc",
                borderRight: "1px solid #e2e8f0",
              }}>
                <div style={{ fontWeight: 700, fontSize: 11, color: "#1e40af", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 6 }}>
                  Amount in Words
                </div>
                <div style={{
                  fontStyle: "italic",
                  color: "#334155",
                  fontSize: 12,
                  fontWeight: 600,
                  padding: "8px 12px",
                  background: "#e0e7ff",
                  borderRadius: 6,
                  border: "1px solid #c7d2fe",
                  lineHeight: 1.5,
                }}>
                  {amountInWords}
                </div>

                <div style={{ marginTop: 14, fontSize: 11, color: "#64748b" }}>
                  <div style={{ fontWeight: 700, color: "#1e40af", marginBottom: 4, fontSize: 11, textTransform: "uppercase" }}>
                    Terms & Conditions
                  </div>
                  <div>1. Goods once sold will not be taken back.</div>
                  <div>2. Interest @ 18% p.a. will be charged after due date.</div>
                  <div>3. Subject to Chennai jurisdiction only.</div>
                </div>
              </div>

              {/* Right – Amounts */}
              <div style={{ padding: "16px 20px", background: "#f0f4ff" }}>
                {[
                  { label: "Subtotal", value: invoice.subtotal, color: "#1e293b", size: 13 },
                  { label: "CGST", value: (parseFloat(String(invoice.gstTotal)) || 0) / 2, color: "#92400e", size: 13 },
                  { label: "SGST", value: (parseFloat(String(invoice.gstTotal)) || 0) / 2, color: "#92400e", size: 13 },
                  { label: "Total GST", value: invoice.gstTotal, color: "#b45309", size: 13 },
                ].map((row) => (
                  <div key={row.label} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "4px 0",
                    borderBottom: "1px dashed #c7d2fe",
                    fontSize: row.size,
                    color: row.color,
                  }}>
                    <span style={{ fontWeight: 600 }}>{row.label}</span>
                    <span style={{ fontWeight: 700 }}>{formatCurrency(row.value)}</span>
                  </div>
                ))}

                {/* Grand Total */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 10,
                  padding: "10px 14px",
                  background: "linear-gradient(135deg, #1e3a8a, #1d4ed8)",
                  borderRadius: 8,
                  boxShadow: "0 4px 12px rgba(30,64,175,0.3)",
                }}>
                  <span style={{ color: "#bfdbfe", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "1px" }}>
                    Grand Total
                  </span>
                  <span style={{ color: "#fbbf24", fontWeight: 900, fontSize: 18 }}>
                    {formatCurrency(invoice.grandTotal)}
                  </span>
                </div>

                {/* Payment */}
                <div style={{ marginTop: 12, fontSize: 11, color: "#475569" }}>
                  <div style={{ fontWeight: 700, color: "#1e40af", fontSize: 11, textTransform: "uppercase", marginBottom: 4 }}>
                    Bank Details
                  </div>
                  <div>Bank: State Bank of India</div>
                  <div>A/C: 1234 5678 9012</div>
                  <div>IFSC: SBIN0001234</div>
                  <div>Branch: T. Nagar, Chennai</div>
                </div>
              </div>
            </div>

            {/* ── SIGNATURE STRIP ── */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              borderTop: "1px solid #e2e8f0",
              padding: "16px 28px",
              background: "#f8fafc",
            }}>
              <div>
                <div style={{ fontSize: 11, color: "#64748b", marginBottom: 40 }}>Customer Signature</div>
                <div style={{
                  borderTop: "1px solid #94a3b8",
                  paddingTop: 4,
                  fontSize: 11,
                  color: "#64748b",
                  fontWeight: 600,
                }}>
                  Received By: ___________________
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, color: "#64748b", marginBottom: 40 }}>For Siva Enterprises</div>
                <div style={{
                  borderTop: "1px solid #94a3b8",
                  paddingTop: 4,
                  fontSize: 11,
                  color: "#1e40af",
                  fontWeight: 700,
                }}>
                  Authorised Signatory
                </div>
              </div>
            </div>

            {/* ── FOOTER ── */}
            <div style={{
              background: "linear-gradient(90deg, #1e3a8a, #1d4ed8, #1e3a8a)",
              padding: "10px 28px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}>
              <div style={{ color: "#bfdbfe", fontSize: 11 }}>
                🙏 Thank you for your business!
              </div>
              <div style={{ color: "#93c5fd", fontSize: 10 }}>
                This is a computer-generated invoice and does not require a physical signature.
              </div>
              <div style={{ color: "#bfdbfe", fontSize: 11 }}>
                Invoice #{invoice.invoiceNo}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="no-print flex items-center justify-between px-6 py-3 bg-gray-50 border-t border-gray-200">
          <p className="text-xs text-slate-500 italic">
            💡 Click &quot;Print Invoice&quot; to open the print dialog. Only the invoice will be printed.
          </p>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg shadow transition text-sm flex items-center gap-1.5"
            >
              🖨️ Print Invoice
            </button>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-lg transition text-sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
