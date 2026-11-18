import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const db = getDb();
    const payments = db.data.payments;
    return NextResponse.json({ success: true, payments });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { studentId, amount, paymentMethod, notes, createdById } = body;

    if (!studentId || !amount) {
      return NextResponse.json({ error: "O'quvchi va summa ko'rsatilishi shart" }, { status: 400 });
    }

    const db = getDb();
    const payment = db.addPayment({
      studentId,
      amount: Number(amount),
      paymentMethod: paymentMethod || "CASH",
      notes,
      createdById,
    });

    return NextResponse.json({ success: true, payment }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
