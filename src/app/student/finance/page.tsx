"use client";

import React, { useState } from "react";
import {
  CreditCard, Download, CheckCircle2, AlertCircle,
  Printer, X, FileText
} from "lucide-react";

export default function StudentFinancePage() {
  const [selectedReceipt, setSelectedReceipt] = useState<any>(null);

  const myPayments = [
    {
      id: "pay_1",
      receiptNumber: "INV-2025-001",
      amount: 1400000,
      course: "Frontend React & Next.js (FE-101)",
      month: "Mart 2025",
      method: "Click",
      date: "2025-03-15",
      status: "COMPLETED",
    },
    {
      id: "pay_0",
      receiptNumber: "INV-2025-000",
      amount: 1400000,
      course: "Frontend React & Next.js (FE-101)",
      month: "Fevral 2025",
      method: "Payme",
      date: "2025-02-15",
      status: "COMPLETED",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          To'lovlarim va Kvitansiyalar
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Shaxsiy to'lovlar tarixi, kvitansiyalarni yuklab olish va qarz holati
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-slate-400">Joriy Balans / Qarz</span>
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-1">
              0 so'm (Qarzdorlik yo'q)
            </div>
            <span className="text-[11px] text-slate-500 mt-1 block">Mart oyi uchun to'liq to'langan</span>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
            <CheckCircle2 className="w-8 h-8" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-slate-400">Keyingi To'lov Muddati</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono mt-1">
              10-aprel, 2025
            </div>
            <span className="text-[11px] text-pink-600 dark:text-pink-400 font-semibold mt-1 block">Aprel oyi uchun 1 400 000 so'm</span>
          </div>
          <div className="p-3 rounded-2xl bg-pink-50 dark:bg-pink-950 text-pink-600">
            <CreditCard className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* To'lovlar tarixi jadvali */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Amalga Oshirilgan To'lovlar Tarixi</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="py-3 px-4">Kvitansiya №</th>
                <th className="py-3 px-4">Kurs / Oy</th>
                <th className="py-3 px-4">Summa</th>
                <th className="py-3 px-4">To'lov Usuli</th>
                <th className="py-3 px-4">Sana</th>
                <th className="py-3 px-4 text-right">Kvitansiya</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {myPayments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-mono font-bold text-pink-600 dark:text-pink-400">
                    {p.receiptNumber}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                    {p.course} ({p.month})
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {p.amount.toLocaleString()} so'm
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                    {p.method}
                  </td>
                  <td className="py-3 px-4 text-slate-400 font-mono">
                    {p.date}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedReceipt(p)}
                      className="px-3 py-1.5 rounded-lg bg-pink-50 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400 font-bold text-[11px] hover:bg-pink-100 flex items-center gap-1.5 ml-auto cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Kvitansiyani ko'rish
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Kvitansiya Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative">
            <button
              onClick={() => setSelectedReceipt(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="text-center pb-4 border-b-2 border-dashed border-slate-200">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-black text-2xl flex items-center justify-center mx-auto mb-2 shadow-md">
                  E
                </div>
                <h2 className="text-xl font-black">EduPro IT Academy</h2>
                <p className="text-xs text-slate-500">Talaba To'lov Kvitansiyasi</p>
                <div className="mt-2 text-xs font-mono font-bold text-indigo-600 bg-indigo-50 inline-block px-3 py-1 rounded-full">
                  {selectedReceipt.receiptNumber}
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Talaba:</span>
                  <span className="font-bold">Anvar Saidov</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Kurs:</span>
                  <span className="font-bold">{selectedReceipt.course}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Summa:</span>
                  <span className="font-extrabold text-emerald-600 font-mono text-sm">
                    {selectedReceipt.amount.toLocaleString()} so'm
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">To'lov Usuli:</span>
                  <span className="font-bold">{selectedReceipt.method}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Sana:</span>
                  <span className="font-mono">{selectedReceipt.date}</span>
                </div>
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
