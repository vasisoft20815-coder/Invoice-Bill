"use client";

export default function InvoiceHeader() {
  return (
    <div>
      {/* Company Title Bar */}
      <div
        className="flex items-center px-4 py-3"
        style={{ background: "linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #1d4ed8 100%)" }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center font-bold text-blue-900 text-xl shadow-lg border-2 border-yellow-300">
            S
          </div>
          <div>
            <h1 className="text-white font-bold text-2xl tracking-wide drop-shadow">
              Siva Enterprises
            </h1>
            <p className="text-blue-200 text-xs">GST Registered | Est. 2015</p>
          </div>
        </div>
        <div className="ml-auto text-right">
          <p className="text-blue-200 text-xs">📍 Chennai, Tamil Nadu</p>
          <p className="text-blue-200 text-xs">📞 +91 98765 43210</p>
        </div>
      </div>

      {/* Invoice Entry Sub-header */}
      <div
        className="text-center py-2 font-semibold text-white text-sm tracking-widest uppercase"
        style={{ background: "linear-gradient(90deg, #1e3a8a, #1d4ed8, #1e3a8a)" }}
      >
        ✦ Invoice Entry ✦
      </div>
    </div>
  );
}
