import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { status } = await req.json();

    const db = getDb();
    const updated = db.updateGuestMessageStatus(id, status);

    if (!updated) {
      return NextResponse.json({ error: "Murojaat topilmadi" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const db = getDb();
    const deleted = db.deleteGuestMessage(id);

    if (!deleted) {
      return NextResponse.json({ error: "Murojaat topilmadi" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Murojaat o'chirildi" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
