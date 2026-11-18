"use client";

import React from "react";
import Link from "next/link";
import {
  GraduationCap, Calendar, Clock, Award, FileText,
  CreditCard, CheckCircle2, ChevronRight, Sparkles,
  BookOpen, Trophy, Flame, HelpCircle
} from "lucide-react";

export default function StudentDashboardPage() {
  const studentData = {
    name: "Anvar Saidov",
    group: "FE-101 (Frontend Intensiv)",
    mentor: "Shohrux Fayzullayev",
    xpPoints: 1450,
    rank: 1,
    streakDays: 14,
    attendanceRate: 98,
    averageScore: 95,
    balance: 0,
    nextLesson: {
      subject: "React: Custom Hooks & Performance",
      date: "Juma, 14:00 - 16:00",
      room: "101 - Alan Turing zali",
      timeRemaining: "Ertaga soat 14:00 da",
    },
    activeHomework: {
      title: "React Custom Hooks & Context API Cart",
      deadline: "3 kun qoldi (31-mart)",
      status: "Yechim yuborilgan (Kutilmoqda)",
    },
  };

  return (
    <div className="space-y-8">
      {/* Tabrik va Gamifikatsiya Sarlavhasi */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            {studentData.group}
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Salom, {studentData.name}! 👋
          </h1>
          <p className="text-xs md:text-sm text-pink-100 max-w-lg">
            Siz joriy haftada guruhda 1-o'rindasiz! 14 kunlik uzluksiz dars davomati rekordingiz davom etmoqda.
          </p>
        </div>

        {/* Gamifikatsiya ko'rsatkichlari */}
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20">
          <div className="text-center px-3 border-r border-white/20">
            <div className="flex items-center justify-center gap-1 text-yellow-300 font-extrabold text-lg">
              <Trophy className="w-5 h-5" /> #{studentData.rank}
            </div>
            <span className="text-[10px] text-pink-100 uppercase tracking-wider font-bold">Reyting</span>
          </div>
          <div className="text-center px-3 border-r border-white/20">
            <div className="flex items-center justify-center gap-1 text-amber-300 font-extrabold text-lg">
              <Flame className="w-5 h-5" /> {studentData.streakDays} kun
            </div>
            <span className="text-[10px] text-pink-100 uppercase tracking-wider font-bold">Streak</span>
          </div>
          <div className="text-center px-3">
            <div className="font-extrabold text-lg font-mono">{studentData.xpPoints}</div>
            <span className="text-[10px] text-pink-100 uppercase tracking-wider font-bold">XP Ball</span>
          </div>
        </div>
      </div>

      {/* KPI Kartochkalari */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-400">O'rtacha Ball</span>
          <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-2">
            {studentData.averageScore} <span className="text-sm font-normal text-slate-400">/ 100</span>
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">A'lochi darajasida</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-400">Davomat Foizi</span>
          <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-2">
            {studentData.attendanceRate}%
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Barcha darslarda ishtirok etilgan</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-400">Faol Vazifalar</span>
          <div className="text-3xl font-extrabold text-purple-600 dark:text-purple-400 mt-2">
            1 ta
          </div>
          <Link href="/student/homeworks" className="text-[11px] text-purple-600 dark:text-purple-400 font-semibold hover:underline mt-1 block">
            Topshirishga o'tish →
          </Link>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-400">To'lov Holati</span>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-2">
            0 so'm (Qarz yo'q)
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Mart oyi to'liq to'langan</span>
        </div>
      </div>

      {/* Keyingi dars & Faol Uy vazifasi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Keyingi Dars */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-pink-500" /> Keyingi Darsingiz
              </span>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-pink-50 text-pink-600 dark:bg-pink-950 dark:text-pink-400">
                {studentData.nextLesson.timeRemaining}
              </span>
            </div>

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
              {studentData.nextLesson.subject}
            </h3>

            <div className="space-y-1.5 text-xs text-slate-500">
              <div>Vaqti: <strong className="text-slate-800 dark:text-slate-200">{studentData.nextLesson.date}</strong></div>
              <div>Xona: <strong className="text-slate-800 dark:text-slate-200">{studentData.nextLesson.room}</strong></div>
              <div>Ustoz: <strong className="text-slate-800 dark:text-slate-200">{studentData.mentor}</strong></div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <Link
              href="/student/schedule"
              className="text-xs font-bold text-pink-600 dark:text-pink-400 hover:underline flex items-center gap-1"
            >
              Haftalik dars jadvalini ko'rish <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Faol Uy Vazifasi */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-purple-500" /> Kutilayotgan Uy Vazifasi
              </span>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400">
                {studentData.activeHomework.deadline}
              </span>
            </div>

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
              {studentData.activeHomework.title}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-2">
              Elektron savdo do'koni uchun tovarlarni savatga qo'shish, o'chirish va narxlarni hisoblovchi Custom Hook yozing.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> {studentData.activeHomework.status}
            </span>
            <Link
              href="/student/homeworks"
              className="px-3.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-sm transition"
            >
              Ko'rish →
            </Link>
          </div>
        </div>
      </div>

      {/* Onlayn Test topshirish banneri */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-indigo-400" /> 1-Modul Oraliq Testi
          </div>
          <h3 className="text-xl font-bold">JavaScript ES6+ va React Bilimingizni Sinang!</h3>
          <p className="text-xs text-slate-300 max-w-xl">
            Test 3 ta savoldan iborat, taymer 20 daqiqa. Natijangiz darhol reyting va ballaringizga qo'shiladi.
          </p>
        </div>
        <Link
          href="/student/tests"
          className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xs shadow-lg shadow-indigo-500/30 transition flex items-center gap-2 shrink-0 cursor-pointer"
        >
          Testni Boshlash (Onlayn) <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
