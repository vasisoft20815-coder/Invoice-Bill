import {
  pgTable,
  serial,
  text,
  numeric,
  integer,
  timestamp,
  boolean,
  jsonb,
} from "drizzle-orm/pg-core";

export const invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  invoiceNo: integer("invoice_no").notNull().unique(),
  invoiceDate: text("invoice_date").notNull(),
  customerId: text("customer_id").notNull(),
  fullName: text("full_name").notNull(),
  address: text("address").notNull(),
  gstin: text("gstin"),
  gstinOptional: boolean("gstin_optional").default(true),
  mobile: text("mobile"),
  email: text("email"),
  subtotal: numeric("subtotal", { precision: 12, scale: 2 }).default("0"),
  gstTotal: numeric("gst_total", { precision: 12, scale: 2 }).default("0"),
  grandTotal: numeric("grand_total", { precision: 12, scale: 2 }).default("0"),
  items: jsonb("items").notNull().default("[]"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type Invoice = typeof invoices.$inferSelect;
export type NewInvoice = typeof invoices.$inferInsert;

export type InvoiceItem = {
  id: string;
  itemName: string;
  qty: number;
  price: number;
  gstPct: number;
  amount: number;
};
