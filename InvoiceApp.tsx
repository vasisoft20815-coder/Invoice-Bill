"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { InvoiceData, InvoiceItem, emptyItem, todayString } from "@/types/invoice";
import InvoiceHeader from "./InvoiceHeader";
import BillingSection from "./BillingSection";
import ItemsTable from "./ItemsTable";
import TotalsBar from "./TotalsBar";
import ActionBar from "./ActionBar";
import NavigationBar from "./NavigationBar";
import StatusBar from "./StatusBar";
import AllReportsModal from "./AllReportsModal";
import PrintPreviewModal from "./PrintPreviewModal";

const newInvoiceData = (invoiceNo: number): InvoiceData => ({
  invoiceNo,
  invoiceDate: todayString(),
  customerId: "",
  fullName: "",
  address: "",
  gstin: "",
  gstinOptional: true,
  mobile: "",
  email: "",
  subtotal: 0,
  gstTotal: 0,
  grandTotal: 0,
  items: [emptyItem()],
});

const computeTotals = (items: InvoiceItem[]) => {
  let subtotal = 0;
  let gstTotal = 0;
  const updatedItems = items.map((item) => {
    const qty = parseFloat(String(item.qty)) || 0;
    const price = parseFloat(String(item.price)) || 0;
    const gstPct = parseFloat(String(item.gstPct)) || 0;
    const base = qty * price;
    const gst = (base * gstPct) / 100;
    const amount = base + gst;
    subtotal += base;
    gstTotal += gst;
    return { ...item, amount };
  });
  return { updatedItems, subtotal, gstTotal, grandTotal: subtotal + gstTotal };
};

export default function InvoiceApp() {
  const [invoice, setInvoice] = useState<InvoiceData>(newInvoiceData(1));
  const [allInvoices, setAllInvoices] = useState<InvoiceData[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [savedCount, setSavedCount] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);
  const [statusMsg, setStatusMsg] = useState("");
  const [nextInvoiceNo, setNextInvoiceNo] = useState(1);
  const [showReports, setShowReports] = useState(false);
  const [showPrint, setShowPrint] = useState(false);
  const [searchNo, setSearchNo] = useState("");
  const [loading, setLoading] = useState(false);
  const mountedRef = useRef(false);

  const fetchAll = useCallback(async () => {
    try {
      const res = await fetch("/api/invoices");
      if (res.ok) {
        const data: InvoiceData[] = await res.json();
        setAllInvoices(data);
        setSavedCount(data.length);
        return data;
      }
    } catch {
      console.error("Failed to fetch invoices");
    }
    return [];
  }, []);

  const fetchNextNo = useCallback(async () => {
    try {
      const res = await fetch("/api/invoices/next-number");
      if (res.ok) {
        const data = await res.json();
        setNextInvoiceNo(data.next);
        return data.next as number;
      }
    } catch {}
    return 1;
  }, []);

  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;
    (async () => {
      const data = await fetchAll();
      const nextNo = await fetchNextNo();
      if (data.length === 0) {
        setInvoice(newInvoiceData(nextNo));
        setCurrentIndex(-1);
      } else {
        setCurrentIndex(0);
        setInvoice(normalizeInvoice(data[0]));
      }
    })();
  }, [fetchAll, fetchNextNo]);

  const normalizeInvoice = (raw: InvoiceData): InvoiceData => ({
    ...raw,
    subtotal: parseFloat(String(raw.subtotal)) || 0,
    gstTotal: parseFloat(String(raw.gstTotal)) || 0,
    grandTotal: parseFloat(String(raw.grandTotal)) || 0,
    items: Array.isArray(raw.items) ? raw.items : [emptyItem()],
    gstinOptional: raw.gstinOptional ?? true,
  });

  const validate = (): string[] => {
    const errs: string[] = [];
    if (!invoice.customerId.trim()) errs.push("Customer ID");
    if (!invoice.fullName.trim()) errs.push("Full Name");
    if (!invoice.address.trim()) errs.push("Address");
    if (!invoice.gstinOptional && !invoice.gstin.trim()) errs.push("GSTIN");
    const hasItems = invoice.items.some(
      (it) => it.itemName.trim() && (parseFloat(String(it.qty)) || 0) > 0
    );
    if (!hasItems) errs.push("At least one valid item");
    return errs;
  };

  const handleSave = async () => {
    const errs = validate();
    if (errs.length > 0) {
      setErrors(errs);
      setStatusMsg("");
      return;
    }
    setErrors([]);
    setLoading(true);
    try {
      if (invoice.id) {
        // update
        const res = await fetch(`/api/invoices/${invoice.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(invoice),
        });
        if (res.ok) {
          const updated = await res.json();
          const newAll = allInvoices.map((inv) =>
            inv.id === updated.id ? normalizeInvoice(updated) : inv
          );
          setAllInvoices(newAll);
          setInvoice(normalizeInvoice(updated));
          setStatusMsg("✅ Invoice updated successfully!");
        } else {
          setStatusMsg("❌ Failed to update invoice.");
        }
      } else {
        // create
        const res = await fetch("/api/invoices", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(invoice),
        });
        if (res.ok) {
          const created = await res.json();
          const newAll = [normalizeInvoice(created), ...allInvoices];
          setAllInvoices(newAll);
          setSavedCount(newAll.length);
          setCurrentIndex(0);
          setInvoice(normalizeInvoice(created));
          const nextNo = await fetchNextNo();
          setNextInvoiceNo(nextNo);
          setStatusMsg("✅ Invoice saved successfully!");
        } else {
          const errData = await res.json();
          setStatusMsg(`❌ ${errData.error || "Failed to save invoice."}`);
        }
      }
    } catch {
      setStatusMsg("❌ Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleNewEntry = async () => {
    const nextNo = await fetchNextNo();
    setInvoice(newInvoiceData(nextNo));
    setCurrentIndex(-1);
    setErrors([]);
    setStatusMsg("📄 New invoice form ready.");
  };

  const handleClearSession = () => {
    setInvoice({ ...newInvoiceData(nextInvoiceNo), items: [emptyItem()] });
    setErrors([]);
    setStatusMsg("🗑️ Form cleared.");
  };

  const handleItemChange = (items: InvoiceItem[]) => {
    const { updatedItems, subtotal, gstTotal, grandTotal } = computeTotals(items);
    setInvoice((prev) => ({ ...prev, items: updatedItems, subtotal, gstTotal, grandTotal }));
  };

  const handleFieldChange = (field: keyof InvoiceData, value: unknown) => {
    setInvoice((prev) => ({ ...prev, [field]: value }));
  };

  const handleNavigate = (dir: "first" | "prev" | "next" | "last") => {
    if (allInvoices.length === 0) return;
    let idx = currentIndex;
    if (dir === "first") idx = 0;
    else if (dir === "prev") idx = Math.max(0, currentIndex - 1);
    else if (dir === "next") idx = Math.min(allInvoices.length - 1, currentIndex + 1);
    else if (dir === "last") idx = allInvoices.length - 1;
    setCurrentIndex(idx);
    setInvoice(normalizeInvoice(allInvoices[idx]));
    setErrors([]);
    setStatusMsg("");
  };

  const handleSearch = async () => {
    if (!searchNo.trim()) return;
    const found = allInvoices.find((inv) => String(inv.invoiceNo) === searchNo.trim());
    if (found) {
      const idx = allInvoices.indexOf(found);
      setCurrentIndex(idx);
      setInvoice(normalizeInvoice(found));
      setErrors([]);
      setStatusMsg(`🔍 Found Invoice #${found.invoiceNo}`);
    } else {
      setStatusMsg(`❌ Invoice #${searchNo} not found.`);
    }
  };

  const handleApplyGst = (gstPct: number) => {
    const newItems = invoice.items.map((it) => ({ ...it, gstPct }));
    handleItemChange(newItems);
  };

  const handleDeleteInvoice = async (id: number) => {
    try {
      const res = await fetch(`/api/invoices/${id}`, { method: "DELETE" });
      if (res.ok) {
        const newAll = allInvoices.filter((inv) => inv.id !== id);
        setAllInvoices(newAll);
        setSavedCount(newAll.length);
        if (newAll.length > 0) {
          setCurrentIndex(0);
          setInvoice(normalizeInvoice(newAll[0]));
        } else {
          const nextNo = await fetchNextNo();
          setInvoice(newInvoiceData(nextNo));
          setCurrentIndex(-1);
        }
        setStatusMsg("🗑️ Invoice deleted.");
      }
    } catch {
      setStatusMsg("❌ Failed to delete invoice.");
    }
  };

  const recordLabel =
    allInvoices.length === 0
      ? "0 / 0"
      : `${currentIndex + 1} / ${allInvoices.length}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-200 to-blue-50 flex flex-col items-center py-4 px-2">
      <div className="w-full max-w-5xl shadow-2xl rounded-xl overflow-hidden border border-blue-200">
        {/* Header */}
        <InvoiceHeader />

        {/* Body */}
        <div className="bg-white">
          {/* Billing + Invoice Info */}
          <BillingSection
            invoice={invoice}
            onFieldChange={handleFieldChange}
            onApplyGst={handleApplyGst}
          />

          {/* Items Table */}
          <ItemsTable items={invoice.items} onChange={handleItemChange} />

          {/* Totals */}
          <TotalsBar
            subtotal={invoice.subtotal}
            gstTotal={invoice.gstTotal}
            grandTotal={invoice.grandTotal}
          />

          {/* Actions */}
          <ActionBar
            loading={loading}
            onSave={handleSave}
            onNewEntry={handleNewEntry}
            onAllReports={() => setShowReports(true)}
            onPrintPreview={() => setShowPrint(true)}
            onSearchInvoice={handleSearch}
            onClearSession={handleClearSession}
          />

          {/* Navigation */}
          <NavigationBar
            recordLabel={recordLabel}
            searchNo={searchNo}
            onSearchNoChange={setSearchNo}
            onNavigate={handleNavigate}
            onFind={handleSearch}
            disableNav={allInvoices.length === 0}
          />

          {/* Status */}
          <StatusBar
            errors={errors}
            statusMsg={statusMsg}
            savedCount={savedCount}
          />
        </div>
      </div>

      {/* Modals */}
      {showReports && (
        <AllReportsModal
          invoices={allInvoices}
          onClose={() => setShowReports(false)}
          onView={(inv: InvoiceData) => {
            const idx = allInvoices.findIndex((i) => i.id === inv.id);
            setCurrentIndex(idx);
            setInvoice(normalizeInvoice(inv));
            setShowReports(false);
          }}
          onDelete={handleDeleteInvoice}
        />
      )}

      {showPrint && (
        <PrintPreviewModal
          invoice={invoice}
          onClose={() => setShowPrint(false)}
        />
      )}
    </div>
  );
}
