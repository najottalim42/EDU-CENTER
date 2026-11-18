import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const db = getDb();
    const groups = db.getGroups();
    return NextResponse.json({ success: true, groups });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, courseId, teacherId, roomId, startDate, capacity, schedules } = body;

    if (!name || !courseId || !teacherId) {
      return NextResponse.json({ error: "Guruh nomi, kurs va o'qituvchi tanlanishi shart" }, { status: 400 });
    }

    const db = getDb();
    const group = db.addGroup({
      name,
      courseId,
      teacherId,
      roomId: roomId || "rm_101",
      startDate: startDate || new Date().toISOString().split("T")[0],
      capacity: Number(capacity) || 20,
      schedules,
    });

    return NextResponse.json({ success: true, group }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
