import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await req.json();

    const db = getDb();
    const updated = db.updateStudent(id, body);

    if (!updated) {
      return NextResponse.json({ error: "O'quvchi topilmadi" }, { status: 404 });
    }

    return NextResponse.json({ success: true, student: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const db = getDb();
    const deleted = db.deleteStudent(id);

    if (!deleted) {
      return NextResponse.json({ error: "O'quvchi topilmadi yoki o'chirilmadi" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "O'quvchi muvaffaqiyatli o'chirildi" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
