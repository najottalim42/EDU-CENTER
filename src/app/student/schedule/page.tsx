"use client";

import React from "react";
import { Calendar, Clock, MapPin, User, CheckCircle2 } from "lucide-react";

export default function StudentSchedulePage() {
  const scheduleDays = [
    { day: "Dushanba", isToday: false, lessons: [{ time: "14:00 - 16:00", subject: "React Hooks & Lifecycle", room: "101-Turing", teacher: "Shohrux Fayzullayev", status: "O'tildi (Keldi)" }] },
    { day: "Seshanba", isToday: false, lessons: [] },
    { day: "Chorshanba", isToday: false, lessons: [{ time: "14:00 - 16:00", subject: "Context API & Global State", room: "101-Turing", teacher: "Shohrux Fayzullayev", status: "O'tildi (Keldi)" }] },
    { day: "Payshanba", isToday: false, lessons: [] },
    { day: "Juma", isToday: true, lessons: [{ time: "14:00 - 16:00", subject: "Custom Hooks & Optimization", room: "101-Turing", teacher: "Shohrux Fayzullayev", status: "Kutilmoqda" }] },
    { day: "Shanba", isToday: false, lessons: [{ time: "11:00 - 13:00", subject: "Amaliy Workshop (Qo'shimcha dars)", room: "101-Turing", teacher: "Shohrux Fayzullayev", status: "Ixtiyoriy" }] },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Mening Dars Jadvalim
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          FE-101 guruhi bo'yicha haftalik darslar tartibi va xonalar
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scheduleDays.map((d, idx) => (
          <div
            key={idx}
            className={`p-5 rounded-2xl border transition ${
              d.isToday
                ? "bg-pink-50/60 dark:bg-pink-950/40 border-pink-500 shadow-md ring-2 ring-pink-500/20"
                : "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800"
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">{d.day}</h3>
              {d.isToday ? (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-500 text-white">
                  Bugun
                </span>
              ) : (
                <span className="text-[10px] text-slate-400 font-medium">
                  {d.lessons.length > 0 ? "Dars kuni" : "Dam olish"}
                </span>
              )}
            </div>

            {d.lessons.length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs">
                Bu kunda dars belgilanmagan
              </div>
            ) : (
              <div className="space-y-3">
                {d.lessons.map((l, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 space-y-2 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">{l.subject}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 space-y-1">
                      <div className="flex items-center gap-1 font-mono font-bold text-pink-600 dark:text-pink-400">
                        <Clock className="w-3.5 h-3.5" /> {l.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {l.room}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" /> Mentor: {l.teacher}
                      </div>
                    </div>
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex justify-between text-[10px]">
                      <span className="text-emerald-600 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> {l.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
