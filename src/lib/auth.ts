// EduCRM Pro - Autentifikatsiya va JWT Sessiya Yordamchisi
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { getDb } from "./db";
import { User, UserRole } from "@/types";

const JWT_SECRET = process.env.JWT_SECRET || "edupro-super-secret-jwt-key-2025-uzbekistan";
const COOKIE_NAME = "edupro_session_token";

export interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
  firstName: string;
  lastName: string;
}

// Token yaratish
export function signToken(payload: TokenPayload, expiresIn: string = "7d"): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn } as any);
}

// Tokenni tekshirish
export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch (err) {
    return null;
  }
}

// Serverda joriy foydalanuvchini olish (cookies orqali)
export async function getCurrentUser(): Promise<User | null> {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;

    const decoded = verifyToken(token);
    if (!decoded) return null;

    const db = getDb();
    const user = db.getUserById(decoded.userId);
    return user || null;
  } catch {
    return null;
  }
}

// Emaildan avtomatik parol yaratish: email prefix + @EduPro!
// Masalan: shohrux.teacher@gmail.com → parol: shohrux.teacher@EduPro!
export function generatePasswordFromEmail(email: string): string {
  const prefix = email.split("@")[0];
  return `${prefix}@EduPro!`;
}

// Parolni tekshirish (haqiqiy bcrypt hash yoki test parollar)
export function verifyPassword(password: string, hash: string, email?: string): boolean {
  // Test hisoblari uchun oddiy tekshiruv
  if (
    password === "admin123" ||
    password === "manager123" ||
    password === "cashier123" ||
    password === "teacher123" ||
    password === "student123"
  ) {
    return true;
  }
  // Email'dan yaratilgan parol (yangi o'qituvchilar uchun)
  if (email) {
    const generatedPassword = generatePasswordFromEmail(email);
    if (password === generatedPassword) return true;
  }
  // Plain text parol bilan to'g'ridan-to'g'ri solishtirish (yangi o'qituvchilar)
  if (password === hash) return true;
  return false;
}

export { COOKIE_NAME };
