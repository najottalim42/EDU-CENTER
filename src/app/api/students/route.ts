import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || undefined;
    const status = searchParams.get("status") || undefined;

    const db = getDb();
    const students = db.getStudents(search, status);
    return NextResponse.json({ success: true, students });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { firstName, lastName, phone, email, parentName, parentPhone, groupId } = body;

    if (!firstName || !lastName || !phone || !email) {
      return NextResponse.json({ error: "Ism, familiya, telefon va email talab qilinadi" }, { status: 400 });
    }

    const db = getDb();
    const student = db.addStudent({
      firstName,
      lastName,
      phone,
      email,
      parentName,
      parentPhone,
      groupId,
    });

    return NextResponse.json({ success: true, student }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
