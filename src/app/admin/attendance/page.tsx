"use client";

import React, { useState } from "react";
import {
  CheckSquare, Calendar, Users, Filter, CheckCircle2,
  XCircle, Clock, AlertCircle, BarChart3
} from "lucide-react";

export default function AttendanceMonitoringPage() {
  const [selectedGroup, setSelectedGroup] = useState("grp_fe101");

  const groupsStats = [
    { id: "grp_fe101", name: "FE-101 (Frontend Intensiv)", teacher: "Shohrux Fayzullayev", rate: 96, students: 20, present: 19, absent: 1 },
    { id: "grp_fe102", name: "FE-102 (Next.js Pro)", teacher: "Shohrux Fayzullayev", rate: 94, students: 18, present: 17, absent: 1 },
    { id: "grp_py201", name: "PY-201 (Python Backend)", teacher: "Nodira Rashidova", rate: 92, students: 18, present: 16, absent: 2 },
    { id: "grp_ui301", name: "UI-301 (UI/UX Mahorati)", teacher: "Jasur Qodirov", rate: 95, students: 15, present: 14, absent: 1 },
  ];

  const recentRecords = [
    { student: "Anvar Saidov", group: "FE-101", status: "PRESENT", time: "14:00", date: "Bugun", note: "Faol ishtirok etdi" },
    { student: "Dilnoza Rahimova", group: "FE-101", status: "PRESENT", time: "14:00", date: "Bugun", note: "" },
    { student: "Jasur Bekmirzayev", group: "FE-101", status: "PRESENT", time: "14:00", date: "Bugun", note: "" },
    { student: "Madina Karimova", group: "FE-101", status: "LATE", time: "14:15", date: "Bugun", note: "15 daqiqa kechikdi" },
    { student: "Sardor Toshmatov", group: "FE-101", status: "EXCUSED", time: "—", date: "Bugun", note: "Olimpiada sababli" },
    { student: "Azizbek Yusupov", group: "PY-201", status: "PRESENT", time: "10:00", date: "Kecha", note: "" },
    { student: "Farrux Jalolov", group: "PY-201", status: "ABSENT", time: "—", date: "Kecha", note: "Sababsiz kelmadi" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Davomat Monitoringi va Tahlili
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Markaz bo'yicha umumiy davomat ko'rsatkichi, guruhlar statistikasi va kechikishlar nazorati
        </p>
      </div>

      {/* Guruhlar bo'yicha kartochkalar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {groupsStats.map((g) => (
          <div
            key={g.id}
            onClick={() => setSelectedGroup(g.id)}
            className={`p-4 rounded-2xl border transition cursor-pointer ${
              selectedGroup === g.id
                ? "bg-indigo-50/60 dark:bg-indigo-950/40 border-indigo-500 shadow-md"
                : "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-slate-300"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white truncate">{g.name}</span>
              <span className="text-xs font-bold font-mono text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                {g.rate}%
              </span>
            </div>
            <div className="text-[11px] text-slate-400 mb-3">Ustoz: {g.teacher}</div>
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-1 text-emerald-600">
                <CheckCircle2 className="w-3.5 h-3.5" /> {g.present} keldi
              </span>
              <span className="flex items-center gap-1 text-rose-500">
                <XCircle className="w-3.5 h-3.5" /> {g.absent} kelmadi
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* So'nggi Davomat Yozuvlari */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Oxirgi Darslar Davomat Qaydlari</h3>
          <span className="text-xs text-slate-400 font-medium">Real vaqt rejimida yangilanadi</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="py-3 px-4">O'quvchi</th>
                <th className="py-3 px-4">Guruhi</th>
                <th className="py-3 px-4">Sana</th>
                <th className="py-3 px-4">Kelgan Vaqti</th>
                <th className="py-3 px-4">Holati</th>
                <th className="py-3 px-4">Izoh</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentRecords.map((r, i) => (
                <tr key={i} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">{r.student}</td>
                  <td className="py-3 px-4 font-semibold text-indigo-600 dark:text-indigo-400">{r.group}</td>
                  <td className="py-3 px-4 text-slate-400 font-mono">{r.date}</td>
                  <td className="py-3 px-4 font-mono font-medium">{r.time}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        r.status === "PRESENT"
                          ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"
                          : r.status === "LATE"
                          ? "bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400"
                          : r.status === "EXCUSED"
                          ? "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400"
                          : "bg-rose-50 text-rose-600 dark:bg-rose-950 dark:text-rose-400"
                      }`}
                    >
                      {r.status === "PRESENT" ? "Keldi" : r.status === "LATE" ? "Kechikdi" : r.status === "EXCUSED" ? "Sababli" : "Kelmadi"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-500 italic">{r.note || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
