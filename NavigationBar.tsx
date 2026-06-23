"use client";

interface Props {
  recordLabel: string;
  searchNo: string;
  onSearchNoChange: (val: string) => void;
  onNavigate: (dir: "first" | "prev" | "next" | "last") => void;
  onFind: () => void;
  disableNav: boolean;
}

export default function NavigationBar({
  recordLabel,
  searchNo,
  onSearchNoChange,
  onNavigate,
  onFind,
  disableNav,
}: Props) {
  const navBtn =
    "w-8 h-8 flex items-center justify-center border border-blue-300 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded font-bold text-xs transition disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 bg-white border-b border-gray-200">
      {/* Record navigation */}
      <div className="flex items-center gap-1.5">
        <span className="text-sm font-semibold text-slate-600 mr-1">Record:</span>
        <button
          className={navBtn}
          onClick={() => onNavigate("first")}
          disabled={disableNav}
          title="First"
        >
          «
        </button>
        <button
          className={navBtn}
          onClick={() => onNavigate("prev")}
          disabled={disableNav}
          title="Previous"
        >
          ‹
        </button>
        <button
          className={navBtn}
          onClick={() => onNavigate("next")}
          disabled={disableNav}
          title="Next"
        >
          ›
        </button>
        <button
          className={navBtn}
          onClick={() => onNavigate("last")}
          disabled={disableNav}
          title="Last"
        >
          »
        </button>
        <div className="ml-2 px-3 py-1 bg-slate-100 border border-slate-200 rounded text-sm text-slate-700 font-mono min-w-[70px] text-center">
          {recordLabel}
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2">
        <label className="text-sm font-semibold text-slate-600">Search (Invoice No):</label>
        <input
          type="text"
          className="border border-blue-300 rounded px-2 py-1 text-sm w-32 focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
          value={searchNo}
          onChange={(e) => onSearchNoChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onFind()}
          placeholder="Invoice #"
        />
        <button
          onClick={onFind}
          className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded shadow transition"
        >
          Find
        </button>
      </div>
    </div>
  );
}
