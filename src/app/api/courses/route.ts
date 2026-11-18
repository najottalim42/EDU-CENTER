import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const db = getDb();
    const courses = db.getCourses();
    return NextResponse.json({ success: true, courses });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, code, description, durationMonths, lessonDurationMinutes, pricePerMonth, category } = body;

    if (!name || !code || !pricePerMonth) {
      return NextResponse.json({ error: "Kurs nomi, kodi va narxi talab qilinadi" }, { status: 400 });
    }

    const db = getDb();
    const course = db.addCourse({
      name,
      code,
      description: description || "",
      durationMonths: Number(durationMonths) || 6,
      lessonDurationMinutes: Number(lessonDurationMinutes) || 120,
      pricePerMonth: Number(pricePerMonth),
      category: category || "IT",
      isActive: true,
    });

    return NextResponse.json({ success: true, course }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
