import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const db = getDb();
    const messages = db.getGuestMessages();
    return NextResponse.json({ success: true, messages });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, phone, course, message } = body;

    if (!fullName || !phone) {
      return NextResponse.json({ error: "Ism va telefon raqami talab qilinadi" }, { status: 400 });
    }

    const db = getDb();
    const newMsg = db.addGuestMessage({
      fullName,
      phone,
      course: course || "Umumiy so'rov",
      message: message || "Kurs va sinov darsi haqida so'radi",
    });

    return NextResponse.json({ success: true, message: newMsg }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
