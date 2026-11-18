"use client";

import React, { useState } from "react";
import {
  HelpCircle, Plus, CheckCircle, Clock, Award,
  Users, ChevronRight, X
} from "lucide-react";

export default function TeacherTestsPage() {
  const [isAddOpen, setIsAddOpen] = useState(false);

  const tests = [
    {
      id: "tst_1",
      group: "FE-101",
      title: "JavaScript ES6+ va React Asoslari Bo'yicha Test",
      duration: "20 daqiqa",
      passingScore: "60 ball",
      questionsCount: 3,
      submissionsCount: 1,
      totalStudents: 5,
      status: "Faol",
    },
    {
      id: "tst_2",
      group: "FE-102",
      title: "Next.js App Router & Server Components Yakuniy Imtihon",
      duration: "30 daqiqa",
      passingScore: "70 ball",
      questionsCount: 10,
      submissionsCount: 0,
      totalStudents: 3,
      status: "Rejalashtirilgan",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Onlayn Testlar va Imtihonlar
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Test savollari banki, avtomatik tekshiruv va natijalar protokoli
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-lg shadow-purple-600/25 transition flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Yangi Test Yaratish
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tests.map((t) => (
          <div
            key={t.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400">
                  {t.group}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                  {t.status}
                </span>
              </div>

              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-3">{t.title}</h3>

              <div className="space-y-2 py-3 border-y border-slate-100 dark:border-slate-800 text-xs text-slate-500">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Vaqti:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{t.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Award className="w-3.5 h-3.5" /> O'tish bali:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{t.passingScore}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><HelpCircle className="w-3.5 h-3.5" /> Savollar:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{t.questionsCount} ta savol</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-mono text-[11px]">
                Topshirdi: <strong>{t.submissionsCount} / {t.totalStudents} talaba</strong>
              </span>
              <span className="font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1 cursor-pointer">
                Natijalar ro'yxati →
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
