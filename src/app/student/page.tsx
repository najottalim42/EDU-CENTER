"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Diamond, Globe, TrendingUp } from "lucide-react";

// Kalendar uchun yordamchi funksiyalar
const DAYS = ["D", "S", "C", "P", "J", "S", "Y"];
const MONTHS = [
  "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
  "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"
];

// Dars bo'ladigan kunlar (misol uchun)
const LESSON_DAYS = [23, 25, 26, 27, 30];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function StudentHomePage() {
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());

  const daysInMonth = getDaysInMonth(calYear, calMonth);
  const firstDay = getFirstDayOfMonth(calYear, calMonth);

  const prevMonth = () => {
    if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); }
    else setCalMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); }
    else setCalMonth(m => m + 1);
  };

  // O'quvchi ma'lumotlari
  const student = {
    kumushlar: 882,
    bosqich: 1,
    xp: 218,
    xpMax: 450,
    reyting: 8906,
  };

  const xpPercent = Math.round((student.xp / student.xpMax) * 100);

  return (
    <div className="max-w-sm mx-auto space-y-4 py-2">
      {/* Kumushlar */}
      <div className="flex items-center gap-2">
        <Diamond className="w-6 h-6 text-blue-400 fill-blue-300" />
        <span className="text-lg font-extrabold text-slate-800 dark:text-white">
          Kumushlar: {student.kumushlar.toLocaleString()}
        </span>
      </div>

      {/* Bosqich va XP Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 space-y-4">

        {/* Bosqich */}
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-500" />
          <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
            Bosqich: <span className="text-slate-900 dark:text-white">{student.bosqich}</span>
          </span>
        </div>

        {/* Progress bar */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-white bg-emerald-500 px-2 py-0.5 rounded-full">
              {student.xp}/{student.xpMax}
            </span>
          </div>
          <div className="w-full h-4 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-700"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>

        {/* XP */}
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-400" />
          <span className="text-sm text-slate-600 dark:text-slate-400">
            XP: <span className="font-extrabold text-slate-900 dark:text-white">{student.xp}</span>
          </span>
        </div>

        {/* Reyting */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Reyting</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Umumiy:{" "}
            <Link href="/student/ranking" className="text-blue-500 font-bold hover:underline">
              {student.reyting.toLocaleString()} - o'rin
            </Link>
          </p>
        </div>
      </div>

      {/* Dars jadvali - Kalendar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Dars jadvali</p>

        {/* Oyni tanlash */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
              {MONTHS[calMonth]} {calYear}
            </span>
            <button className="p-0.5 text-slate-400 hover:text-slate-600">
              <ChevronRight className="w-4 h-4 rotate-90" />
            </button>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={prevMonth}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextMonth}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Kun nomlari */}
        <div className="grid grid-cols-7 mb-1">
          {DAYS.map((d) => (
            <div key={d} className="text-center text-[11px] font-bold text-slate-400 py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Kunlar */}
        <div className="grid grid-cols-7 gap-y-1">
          {/* Bo'sh kataklar */}
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {/* Haqiqiy kunlar */}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
            const isToday =
              day === today.getDate() &&
              calMonth === today.getMonth() &&
              calYear === today.getFullYear();
            const hasLesson = LESSON_DAYS.includes(day);

            return (
              <div key={day} className="flex flex-col items-center py-0.5">
                <span
                  className={`w-7 h-7 flex items-center justify-center rounded-full text-xs font-semibold transition
                    ${isToday
                      ? "border-2 border-slate-400 text-slate-700 dark:text-white font-bold"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                >
                  {day}
                </span>
                {/* Dars belgisi */}
                {hasLesson && (
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-0.5" />
                )}
              </div>
            );
          })}
        </div>

        {/* Izoh */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500 inline-block" />
            Dars bor kun
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full border border-slate-400 inline-block" />
            Bugun
          </span>
        </div>
      </div>
    </div>
  );
}
