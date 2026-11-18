import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const db = getDb();
    const leads = db.data.leads;
    return NextResponse.json({ success: true, leads });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, phone, courseId, source, status, notes } = body;

    if (!fullName || !phone) {
      return NextResponse.json({ error: "Ism va telefon raqami talab qilinadi" }, { status: 400 });
    }

    const db = getDb();
    const lead = db.addLead({
      fullName,
      phone,
      courseId,
      source: source || "TELEGRAM",
      status: status || "NEW",
      notes,
    });

    return NextResponse.json({ success: true, lead }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
