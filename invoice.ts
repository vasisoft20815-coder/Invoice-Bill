export interface InvoiceItem {
  id: string;
  itemName: string;
  qty: number | string;
  price: number | string;
  gstPct: number | string;
  amount: number;
}

export interface InvoiceData {
  id?: number;
  invoiceNo: number;
  invoiceDate: string;
  customerId: string;
  fullName: string;
  address: string;
  gstin: string;
  gstinOptional: boolean;
  mobile: string;
  email: string;
  subtotal: number;
  gstTotal: number;
  grandTotal: number;
  items: InvoiceItem[];
}

export const emptyItem = (): InvoiceItem => ({
  id: crypto.randomUUID(),
  itemName: "",
  qty: "",
  price: "",
  gstPct: 0,
  amount: 0,
});

export const formatCurrency = (val: number | string): string => {
  const n = typeof val === "string" ? parseFloat(val) : val;
  return isNaN(n) ? "₹0.00" : `₹${n.toFixed(2)}`;
};

export const todayString = (): string => {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${yyyy}-${mm}-${dd}`;
};

export const formatDisplayDate = (dateStr: string): string => {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-");
  return `${d}-${m}-${y}`;
};
