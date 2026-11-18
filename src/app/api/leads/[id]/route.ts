import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { status } = await req.json();

    if (!status) {
      return NextResponse.json({ error: "Yangi status ko'rsatilishi shart" }, { status: 400 });
    }

    const db = getDb();
    const updated = db.updateLeadStatus(id, status);

    if (!updated) {
      return NextResponse.json({ error: "Lid topilmadi" }, { status: 404 });
    }

    return NextResponse.json({ success: true, lead: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
