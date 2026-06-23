import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { invoices } from "@/db/schema";
import { eq } from "drizzle-orm";

// PUT /api/invoices/:id — update invoice
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const [updated] = await db
      .update(invoices)
      .set({
        invoiceDate: body.invoiceDate,
        customerId: body.customerId,
        fullName: body.fullName,
        address: body.address,
        gstin: body.gstin || null,
        gstinOptional: body.gstinOptional ?? true,
        mobile: body.mobile || null,
        email: body.email || null,
        subtotal: String(body.subtotal ?? 0),
        gstTotal: String(body.gstTotal ?? 0),
        grandTotal: String(body.grandTotal ?? 0),
        items: body.items ?? [],
        updatedAt: new Date(),
      })
      .where(eq(invoices.id, parseInt(id)))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update invoice" }, { status: 500 });
  }
}

// DELETE /api/invoices/:id
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await db.delete(invoices).where(eq(invoices.id, parseInt(id)));
    return NextResponse.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to delete invoice" }, { status: 500 });
  }
}
