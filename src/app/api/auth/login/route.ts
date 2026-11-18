import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { signToken, verifyPassword, COOKIE_NAME } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email va parolni kiriting" }, { status: 400 });
    }

    const db = getDb();
    const user = db.getUserByEmail(email);

    if (!user) {
      return NextResponse.json({ error: "Foydalanuvchi topilmadi" }, { status: 401 });
    }

    if (!user.isActive) {
      return NextResponse.json({ error: "Akkaunt faolsizlantirilgan" }, { status: 403 });
    }

    const isMatch = verifyPassword(password, user.passwordHash, user.email);
    if (!isMatch) {
      return NextResponse.json({ error: "Noto'g'ri parol" }, { status: 401 });
    }

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName,
        avatarUrl: user.avatarUrl,
      },
      token,
    });

    // Xavfsiz HttpOnly Cookie o'rnatish
    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 kun
      path: "/",
    });

    return response;
  } catch (error: any) {
    return NextResponse.json({ error: "Server xatosi: " + error.message }, { status: 500 });
  }
}
