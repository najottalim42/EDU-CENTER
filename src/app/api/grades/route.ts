import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const groupId = searchParams.get("groupId");
    const studentId = searchParams.get("studentId");

    const db = getDb();
    let grades = db.data.grades;
    if (groupId) grades = grades.filter(g => g.groupId === groupId);
    if (studentId) grades = grades.filter(g => g.studentId === studentId);

    return NextResponse.json({ success: true, grades });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { groupId, studentId, date, type, score, maxScore, comment } = body;

    if (!groupId || !studentId || score === undefined) {
      return NextResponse.json({ error: "Guruh, o'quvchi va ball ko'rsatilishi shart" }, { status: 400 });
    }

    const db = getDb();
    const grade = db.addGrade({
      groupId,
      studentId,
      date: date || new Date().toISOString().split("T")[0],
      type: type || "LESSON",
      score: Number(score),
      maxScore: Number(maxScore) || 100,
      comment,
    });

    return NextResponse.json({ success: true, grade }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
