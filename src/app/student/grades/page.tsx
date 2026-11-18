"use client";

import React from "react";
import { CheckSquare, Award, TrendingUp, Calendar, CheckCircle2 } from "lucide-react";

export default function StudentGradesPage() {
  const gradeRecords = [
    { date: "2025-03-26", type: "Darsdagi javob", score: 95, max: 100, topic: "React Custom Hooks & Context API", comment: "A'lo javob va tushuntirish" },
    { date: "2025-03-24", type: "Oraliq test", score: 92, max: 100, topic: "JavaScript ES6+ & DOM asoslari", comment: "1-modul testi" },
    { date: "2025-03-21", type: "Uy vazifasi", score: 95, max: 100, topic: "Tailwind CSS Responsive Dashboard", comment: "Dizayn ajoyib ishlangan" },
    { date: "2025-03-18", type: "Darsdagi javob", score: 90, max: 100, topic: "React State & useEffect", comment: "Yaxshi natija" },
  ];

  const attendanceDays = [
    { date: "2025-03-26", status: "PRESENT", note: "Keldi (Faol qatnashdi)" },
    { date: "2025-03-24", status: "PRESENT", note: "Keldi" },
    { date: "2025-03-21", status: "PRESENT", note: "Keldi" },
    { date: "2025-03-19", status: "PRESENT", note: "Keldi" },
    { date: "2025-03-17", status: "PRESENT", note: "Keldi" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Baholarim va Davomat Statistikasi
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          O'zlashtirish darajasi, oraliq baholar va darslardagi qatnash ko'rsatkichlari
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-slate-400">Umumiy O'rtacha Ball</span>
            <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono mt-1">
              95.2 <span className="text-sm font-normal text-slate-400">/ 100</span>
            </div>
            <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">A darajali o'zlashtirish</span>
          </div>
          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600">
            <Award className="w-8 h-8" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-slate-400">Dars Davomati</span>
            <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-1">
              98%
            </div>
            <span className="text-[11px] text-slate-500 mt-1 block">Jami 14 ta darsdan 14 tasiga kelindi</span>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
            <CheckCircle2 className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Baholar Tarixi */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Barcha Baholarim Tarixi</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="py-3 px-4">Sana</th>
                <th className="py-3 px-4">Baho Turi</th>
                <th className="py-3 px-4">Mavzu</th>
                <th className="py-3 px-4">Ball</th>
                <th className="py-3 px-4">Mentor Izohi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {gradeRecords.map((g, i) => (
                <tr key={i} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-mono text-slate-400">{g.date}</td>
                  <td className="py-3 px-4 font-semibold text-pink-600 dark:text-pink-400">{g.type}</td>
                  <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{g.topic}</td>
                  <td className="py-3 px-4 font-mono font-extrabold text-indigo-600 dark:text-indigo-400">
                    {g.score} / {g.max}
                  </td>
                  <td className="py-3 px-4 text-slate-500 italic">"{g.comment}"</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
