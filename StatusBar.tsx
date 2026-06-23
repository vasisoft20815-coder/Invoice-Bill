"use client";

interface Props {
  errors: string[];
  statusMsg: string;
  savedCount: number;
}

export default function StatusBar({ errors, statusMsg, savedCount }: Props) {
  const hasErrors = errors.length > 0;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-gradient-to-r from-slate-50 to-blue-50 border-t border-gray-200 min-h-[40px]">
      {/* Left – Errors or Status */}
      <div className="flex items-center gap-2">
        {hasErrors ? (
          <>
            <span className="text-orange-500 text-base">⚠️</span>
            <span className="text-orange-700 text-xs font-medium">
              Missing/invalid: {errors.join(", ")}.
            </span>
          </>
        ) : statusMsg ? (
          <span
            className={`text-xs font-medium ${
              statusMsg.startsWith("✅")
                ? "text-green-700"
                : statusMsg.startsWith("❌")
                ? "text-red-600"
                : "text-blue-700"
            }`}
          >
            {statusMsg}
          </span>
        ) : (
          <span className="text-xs text-slate-400 italic">Ready</span>
        )}
      </div>

      {/* Right – Stats */}
      <div className="flex items-center gap-3 text-xs text-slate-500">
        <span>
          Saved invoices:{" "}
          <span className="font-bold text-blue-700">{savedCount}</span>
        </span>
        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded font-semibold border border-blue-200">
          Mode: PostgreSQL DB
        </span>
      </div>
    </div>
  );
}
