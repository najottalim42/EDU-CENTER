"use client";

import React from "react";
import { DollarSign, CheckCircle2, Clock, Calendar, TrendingUp } from "lucide-react";

export default function TeacherSalaryPage() {
  const salaryInfo = {
    mentorName: "Shohrux Fayzullayev",
    specialization: "Full-Stack Web (React, Next.js)",
    salaryType: "FIXED",
    baseSalary: 12000000,
    currentMonthBonus: 500000,
    deductions: 0,
    totalExpected: 12500000,
    completedLessonsThisMonth: 24,
    totalStudentsTaught: 41,
  };

  const paymentHistory = [
    { month: "Fevral 2025", amount: 13000000, bonus: 1000000, status: "To'langan", paidAt: "2025-03-05", method: "Karta" },
    { month: "Yanvar 2025", amount: 12500000, bonus: 500000, status: "To'langan", paidAt: "2025-02-05", method: "Karta" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Mening Oylik Daromadim
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Mentorning shaxsiy maoshi, darslar soni va bonuslar hisob-kitobi (faqat shaxsiy ma'lumot)
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-400">Joriy Oy Uchun Hisoblangan</span>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-2">
            {salaryInfo.totalExpected.toLocaleString()} so'm
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Fix stavka: {salaryInfo.baseSalary.toLocaleString()} so'm</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-400">Bonus & Rag'batlantirish</span>
          <div className="text-2xl font-extrabold text-purple-600 dark:text-purple-400 font-mono mt-2">
            +{salaryInfo.currentMonthBonus.toLocaleString()} so'm
          </div>
          <span className="text-[11px] text-purple-500 mt-1 block">Talabalar yaxshi natijasi uchun</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-400">O'tilgan Darslar</span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono mt-2">
            {salaryInfo.completedLessonsThisMonth} ta dars
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">3 ta guruh bo'yicha jami</span>
        </div>
      </div>

      {/* Tarix */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Oylik Maoshlar To'lov Tarixi</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="py-3 px-4">Oy</th>
                <th className="py-3 px-4">Asosiy Maosh</th>
                <th className="py-3 px-4">Bonus</th>
                <th className="py-3 px-4">Jami To'langan</th>
                <th className="py-3 px-4">To'langan Sana</th>
                <th className="py-3 px-4">Holati</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paymentHistory.map((p, i) => (
                <tr key={i} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">{p.month}</td>
                  <td className="py-3 px-4 font-mono font-medium">{salaryInfo.baseSalary.toLocaleString()} so'm</td>
                  <td className="py-3 px-4 font-mono text-emerald-600">+{p.bonus.toLocaleString()} so'm</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-600">{p.amount.toLocaleString()} so'm</td>
                  <td className="py-3 px-4 font-mono text-slate-400">{p.paidAt}</td>
                  <td className="py-3 px-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 flex items-center gap-1 w-fit">
                      <CheckCircle2 className="w-3 h-3" /> {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
