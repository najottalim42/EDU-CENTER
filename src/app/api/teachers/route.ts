import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const db = getDb();
    const teachers = db.getTeachers();
    return NextResponse.json({ success: true, teachers });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { firstName, lastName, phone, email, password, specialization, salaryType, salaryAmount, bio } = body;

    if (!firstName || !lastName || !phone || !email || !password || !specialization) {
      return NextResponse.json(
        { error: "Barcha majburiy maydonlarni to'ldiring (parol ham kiritilishi shart)" },
        { status: 400 }
      );
    }

    const db = getDb();
    const teacher = db.addTeacher({
      firstName,
      lastName,
      phone,
      email,
      password, // Admin tomonidan kiritilgan parol
      specialization,
      salaryType: salaryType || "FIXED",
      salaryAmount: Number(salaryAmount) || 0,
      bio,
    });

    return NextResponse.json({ success: true, teacher }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
