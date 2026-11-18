import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const groupId = searchParams.get("groupId");
    const date = searchParams.get("date");

    const db = getDb();
    let records = db.data.attendance;
    if (groupId) records = records.filter(a => a.groupId === groupId);
    if (date) records = records.filter(a => a.date === date);

    return NextResponse.json({ success: true, attendance: records });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { groupId, date, records, markedBy } = body;

    if (!groupId || !date || !records || !Array.isArray(records)) {
      return NextResponse.json({ error: "Guruh, sana va davomat ma'lumotlari kerak" }, { status: 400 });
    }

    const db = getDb();
    db.setAttendance(groupId, date, records, markedBy);

    return NextResponse.json({ success: true, message: "Davomat muvaffaqiyatli saqlandi" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
