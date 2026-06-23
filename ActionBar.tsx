"use client";

interface Props {
  loading: boolean;
  onSave: () => void;
  onNewEntry: () => void;
  onAllReports: () => void;
  onPrintPreview: () => void;
  onSearchInvoice: () => void;
  onClearSession: () => void;
}

const btnBase =
  "px-4 py-2 text-sm font-semibold rounded shadow transition flex items-center gap-1.5 border whitespace-nowrap";

export default function ActionBar({
  loading,
  onSave,
  onNewEntry,
  onAllReports,
  onPrintPreview,
  onSearchInvoice,
  onClearSession,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200">
      <button
        onClick={onSave}
        disabled={loading}
        className={`${btnBase} bg-amber-400 hover:bg-amber-500 text-amber-900 border-amber-500 disabled:opacity-60`}
      >
        {loading ? "⏳" : "💾"} Save
      </button>

      <button
        onClick={onNewEntry}
        className={`${btnBase} bg-amber-400 hover:bg-amber-500 text-amber-900 border-amber-500`}
      >
        📄 New Entry
      </button>

      <button
        onClick={onAllReports}
        className={`${btnBase} bg-amber-400 hover:bg-amber-500 text-amber-900 border-amber-500`}
      >
        📊 All Reports
      </button>

      <button
        onClick={onPrintPreview}
        className={`${btnBase} bg-amber-400 hover:bg-amber-500 text-amber-900 border-amber-500`}
      >
        🖨️ Print Preview
      </button>

      <button
        onClick={onSearchInvoice}
        className={`${btnBase} bg-amber-400 hover:bg-amber-500 text-amber-900 border-amber-500`}
      >
        🔍 Search Invoice
      </button>

      <button
        onClick={onClearSession}
        className={`${btnBase} bg-pink-500 hover:bg-pink-600 text-white border-pink-600`}
      >
        🗑️ Clear Session (No Storage)
      </button>
    </div>
  );
}
