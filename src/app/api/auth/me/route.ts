import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    }

    const db = getDb();

    // O'qituvchi yoki o'quvchi ID sini aniqlash
    let teacherId: string | null = null;
    let studentId: string | null = null;

    if (user.role === "TEACHER") {
      const teacher = db.getTeacherByUserId(user.id);
      teacherId = teacher?.id || null;
    }
    if (user.role === "STUDENT") {
      const student = db.getStudentByUserId(user.id);
      studentId = student?.id || null;
    }

    return NextResponse.json({
      success: true,
      authenticated: true,
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName,
        avatarUrl: user.avatarUrl,
        teacherId,
        studentId,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
