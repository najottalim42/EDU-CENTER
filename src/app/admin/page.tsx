"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Users, Layers, CreditCard, AlertCircle, Sparkles,
  TrendingUp, Calendar, ArrowUpRight, ArrowDownRight,
  Clock, CheckCircle, ChevronRight, DollarSign, UserCheck
} from "lucide-react";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setStats(data.stats);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const todayLessons = [
    { time: "10:00 - 12:00", group: "PY-201 (Python Backend)", room: "102-Hopper", teacher: "Nodira Rashidova", students: 18, status: "Dars o'tilmoqda" },
    { time: "14:00 - 16:00", group: "FE-101 (Frontend Intensiv)", room: "101-Turing", teacher: "Shohrux Fayzullayev", students: 20, status: "Kutilmoqda" },
    { time: "14:00 - 15:30", group: "UI-301 (UI/UX Mahorati)", room: "201-Lovelace", teacher: "Jasur Qodirov", students: 15, status: "Kutilmoqda" },
    { time: "16:30 - 18:30", group: "FE-102 (Next.js Pro)", room: "101-Turing", teacher: "Shohrux Fayzullayev", students: 18, status: "Kutilmoqda" },
  ];

  const recentPayments = [
    { student: "Anvar Saidov", course: "FE-101", amount: 1400000, method: "Click", receipt: "INV-2025-001", time: "Bugun 11:20" },
    { student: "Jasur Bekmirzayev", course: "FE-101", amount: 2800000, method: "Payme", receipt: "INV-2025-002", time: "Bugun 10:45" },
    { student: "Madina Karimova", course: "FE-101", amount: 1400000, method: "Naqd", receipt: "INV-2025-003", time: "Kecha" },
    { student: "Shahzod Alimov", course: "FE-102", amount: 1400000, method: "Karta", receipt: "INV-2025-004", time: "2 kun oldin" },
  ];

  return (
    <div className="space-y-8">
      {/* Sahifa sarlavhasi */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Boshqaruv Paneli (Admin ERP)
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
            EduPro IT Academy markazining real vaqt rejimidagi ko'rsatkichlari
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/finance"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 transition flex items-center gap-2"
          >
            <CreditCard className="w-4 h-4" /> To'lov Qabul Qilish
          </Link>
          <Link
            href="/admin/students"
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-750 transition flex items-center gap-2"
          >
            <Users className="w-4 h-4 text-indigo-500" /> Yangi O'quvchi
          </Link>
        </div>
      </div>

      {/* KPI Kartochkalari */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Jami O'quvchilar */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase text-slate-400">Jami O'quvchilar</span>
            <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {stats?.totalStudents || 20}
            </span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> +15% bu oy
            </span>
          </div>
          <div className="mt-3 text-[11px] text-slate-500 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Faol o'quvchilar: {stats?.activeStudents || 18} nafar</span>
          </div>
        </div>

        {/* Oylik Tushum */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase text-slate-400">Oylik Tushum</span>
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {(stats?.totalIncome || 8500000).toLocaleString()} <span className="text-xs font-semibold text-slate-400">so'm</span>
            </span>
          </div>
          <div className="mt-3 text-[11px] text-slate-500 flex items-center gap-2">
            <span className="text-emerald-600 font-semibold flex items-center">
              <ArrowUpRight className="w-3 h-3" /> Reja 88%
            </span>
            <span>• Sof foyda: {(stats?.netProfit || 4200000).toLocaleString()} so'm</span>
          </div>
        </div>

        {/* Qarzdorlar */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase text-slate-400">Qarzdorlik</span>
            <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">
              {(stats?.totalDebtAmount || 4500000).toLocaleString()} <span className="text-xs font-semibold">so'm</span>
            </span>
          </div>
          <div className="mt-3 text-[11px] text-slate-500 flex items-center justify-between">
            <span className="text-rose-500 font-semibold">{stats?.debtorsCount || 4} nafar o'quvchi qarzdor</span>
            <Link href="/admin/finance" className="text-indigo-600 dark:text-indigo-400 hover:underline">
              Ko'rish →
            </Link>
          </div>
        </div>

        {/* Faol Guruhlar & Davomat */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase text-slate-400">Guruhlar & Davomat</span>
            <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {stats?.activeGroups || 6} <span className="text-sm font-normal text-slate-400">guruh</span>
            </span>
            <span className="text-xs font-semibold text-purple-600 bg-purple-50 dark:bg-purple-950 px-2 py-0.5 rounded-full">
              {stats?.attendanceRate || 94}% davomat
            </span>
          </div>
          <div className="mt-3 text-[11px] text-slate-500 flex items-center gap-2">
            <span>O'qituvchilar: {stats?.totalTeachers || 3} nafar mentor</span>
          </div>
        </div>
      </div>

      {/* 2-Qator: Grafiklar va Bugungi Darslar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Bugungi darslar jadvali */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-500" /> Bugungi Darslar Jadvali
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Xonalar va o'qituvchilar bandligi</p>
            </div>
            <Link
              href="/admin/schedule"
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              Haftalik kalendar <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {todayLessons.map((l, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-bold shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{l.group}</h4>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                      <span className="font-medium text-slate-600 dark:text-slate-300">{l.room}</span>
                      <span>•</span>
                      <span>{l.teacher}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 justify-between sm:justify-end">
                  <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300">
                    {l.time}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      l.status === "Dars o'tilmoqda"
                        ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 animate-pulse"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {l.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* So'nggi to'lovlar */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-emerald-500" /> Oxirgi Qabul Qilingan To'lovlar
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Avtomatik kvitansiya raqamlari bilan</p>
            </div>
            <Link
              href="/admin/finance"
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              Barchasi <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {recentPayments.map((p, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between"
              >
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{p.student}</div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                    <span className="font-mono text-indigo-600 dark:text-indigo-400">{p.receipt}</span>
                    <span>•</span>
                    <span>{p.method}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                    +{p.amount.toLocaleString()} so'm
                  </div>
                  <span className="text-[10px] text-slate-400">{p.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3-Qator: CRM Lidlar & Tezkor Boshqaruv tugmalari */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-indigo-400" /> CRM Lidlar Voronkasi
          </div>
          <h3 className="text-xl font-bold">Yangi mijozlar va sinov darsi so'rovlari</h3>
          <p className="text-xs text-slate-300 max-w-xl">
            Instagram, Telegram va veb-saytdan kelgan lidlarni kanban doskasida kuzating va yangi guruhlarga biriktiring.
          </p>
        </div>
        <Link
          href="/admin/leads"
          className="px-6 py-3 rounded-xl bg-white text-indigo-950 hover:bg-slate-100 font-bold text-xs shadow-lg transition flex items-center gap-2 shrink-0 cursor-pointer"
        >
          Lidlar Kanbanga O'tish <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
