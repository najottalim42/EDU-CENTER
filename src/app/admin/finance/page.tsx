"use client";

import React, { useState, useEffect } from "react";
import {
  CreditCard, Plus, DollarSign, Printer, Download,
  CheckCircle, AlertCircle, FileText, X, ArrowUpRight,
  TrendingDown, TrendingUp, Search, Loader2
} from "lucide-react";

export default function FinancePage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal holatlari
  const [isAddPaymentOpen, setIsAddPaymentOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<any>(null);

  // Yangi to'lov formasi
  const [formData, setFormData] = useState({
    studentId: "std_2", // Default qarzdor talaba (Dilnoza)
    amount: 1400000,
    paymentMethod: "CLICK",
    notes: "Oylik to'lov",
  });

  const fetchData = async () => {
    try {
      const [payRes, stdRes] = await Promise.all([
        fetch("/api/finance/payments"),
        fetch("/api/students"),
      ]);
      const payData = await payRes.json();
      const stdData = await stdRes.json();

      if (payData.success) setPayments(payData.payments);
      if (stdData.success) setStudents(stdData.students);
      setLoading(false);
    } catch {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/finance/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setIsAddPaymentOpen(false);
        // Yangi kvitansiyani ko'rsatish
        setSelectedReceipt(data.payment);
        fetchData();
      }
    } catch {
      alert("To'lovni saqlashda xatolik");
    }
  };

  const totalIncome = payments.reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = 26850000;
  const debtors = students.filter((s) => s.balance < 0);
  const totalDebt = Math.abs(debtors.reduce((acc, curr) => acc + curr.balance, 0));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Moliya, Kassa va To'lovlar
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Barcha to'lovlar, kvitansiyalar, qarzdorliklar va markaz xarajatlari
          </p>
        </div>

        <button
          onClick={() => setIsAddPaymentOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 transition flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> To'lov Qabul Qilish
        </button>
      </div>

      {/* Moliyaviy Ko'rsatkichlar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase text-slate-400">Jami Tushum</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
            +{totalIncome.toLocaleString()} so'm
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Barcha qabul qilingan to'lovlar</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase text-slate-400">Jami Qarzdorlik</span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/60">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 font-mono">
            -{totalDebt.toLocaleString()} so'm
          </div>
          <span className="text-[11px] text-rose-500 font-medium mt-1 block">{debtors.length} nafar o'quvchi qarzdor</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase text-slate-400">Oylik Xarajatlar</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 font-mono">
            {totalExpenses.toLocaleString()} so'm
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Ijara, oyliklar, kommunal, reklama</span>
        </div>
      </div>

      {/* To'lovlar Ro'yxati */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Qabul Qilingan To'lovlar Tarixi</h3>
          <span className="text-xs text-slate-400 font-medium">Jami {payments.length} ta kvitansiya</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="py-3 px-4">Kvitansiya №</th>
                <th className="py-3 px-4">O'quvchi</th>
                <th className="py-3 px-4">Summa</th>
                <th className="py-3 px-4">To'lov Usuli</th>
                <th className="py-3 px-4">Sana</th>
                <th className="py-3 px-4">Izoh</th>
                <th className="py-3 px-4 text-right">Kvitansiya (PDF)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-400">
                    <Loader2 className="w-5 h-5 animate-spin mx-auto mb-1 text-indigo-500" />
                    Yuklanmoqda...
                  </td>
                </tr>
              ) : (
                payments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {p.receiptNumber}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                      {p.studentName || "O'quvchi"}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      +{p.amount.toLocaleString()} so'm
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {p.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-400 font-mono">
                      {p.createdAt?.split("T")[0]}
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {p.notes || "Oylik to'lov"}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedReceipt(p)}
                        className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 font-bold text-[11px] flex items-center gap-1.5 ml-auto cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" /> Chop etish
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* To'lov Qabul Qilish Modali */}
      {isAddPaymentOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">To'lov Qabul Qilish</h3>
              <button onClick={() => setIsAddPaymentOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddPayment} className="space-y-4 mt-4">
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">O'quvchini Tanlang</label>
                <select
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.user?.firstName} {s.user?.lastName} (Balans: {s.balance.toLocaleString()} so'm)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Summa (So'm)</label>
                <input
                  type="number"
                  required
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">To'lov Usuli</label>
                <select
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="CLICK">Click</option>
                  <option value="PAYME">Payme</option>
                  <option value="CASH">Naqd pul</option>
                  <option value="CARD">Plastik karta (Terminal)</option>
                  <option value="BANK_TRANSFER">Bank orqali o'tkazma</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Izoh</label>
                <input
                  type="text"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Masalan: Aprel oyi kursi uchun to'lov"
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddPaymentOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md"
                >
                  To'lovni Tasdiqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Rasmiy PDF / Chop Etish Kvitansiyasi Modali */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative">
            <button
              onClick={() => setSelectedReceipt(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Kvitansiya shabloni */}
            <div className="space-y-6">
              <div className="text-center pb-4 border-b-2 border-dashed border-slate-200">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-black text-2xl flex items-center justify-center mx-auto mb-2 shadow-md">
                  E
                </div>
                <h2 className="text-xl font-black tracking-tight">EduPro IT Academy</h2>
                <p className="text-xs text-slate-500">Rasmiy To'lov Kvitansiyasi</p>
                <div className="mt-2 text-xs font-mono font-bold text-indigo-600 bg-indigo-50 inline-block px-3 py-1 rounded-full">
                  {selectedReceipt.receiptNumber}
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">O'quvchi:</span>
                  <span className="font-bold text-slate-900">{selectedReceipt.studentName || "O'quvchi"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">To'lov miqdori:</span>
                  <span className="font-extrabold text-emerald-600 text-sm font-mono">
                    {selectedReceipt.amount.toLocaleString()} so'm
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">To'lov usuli:</span>
                  <span className="font-bold">{selectedReceipt.paymentMethod}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Sana va vaqt:</span>
                  <span className="font-mono text-slate-700">
                    {selectedReceipt.createdAt?.replace("T", " ").substring(0, 19)}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Izoh:</span>
                  <span className="text-slate-700">{selectedReceipt.notes || "Oylik to'lov"}</span>
                </div>
              </div>

              <div className="pt-4 border-t-2 border-dashed border-slate-200 text-center text-[10px] text-slate-400 space-y-1">
                <p>EduPro IT Academy • Toshkent sh., Chilonzor tumani</p>
                <p>Ushbu hujjat elektron tarzda tasdiqlangan va to'liq yuridik kuchga ega.</p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> Kvitansiyani Chop Etish (PDF)
                </button>
                <button
                  onClick={() => setSelectedReceipt(null)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Yopish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
