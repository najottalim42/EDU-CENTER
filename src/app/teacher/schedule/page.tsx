"use client";

import React from "react";
import { Calendar, Clock, MapPin, Users, CheckCircle } from "lucide-react";

export default function TeacherSchedulePage() {
  const weeklySchedule = [
    { day: "Dushanba", slots: [{ group: "FE-101 (Frontend Intensiv)", time: "14:00 - 16:00", room: "101-Turing", students: 20 }, { group: "FND-401 (Foundation C++)", time: "16:30 - 18:00", room: "202-Al-Xorazmiy", students: 18 }] },
    { day: "Seshanba", slots: [{ group: "FE-102 (Next.js Pro)", time: "16:30 - 18:30", room: "101-Turing", students: 18 }] },
    { day: "Chorshanba", slots: [{ group: "FE-101 (Frontend Intensiv)", time: "14:00 - 16:00", room: "101-Turing", students: 20 }, { group: "FND-401 (Foundation C++)", time: "16:30 - 18:00", room: "202-Al-Xorazmiy", students: 18 }] },
    { day: "Payshanba", slots: [{ group: "FE-102 (Next.js Pro)", time: "16:30 - 18:30", room: "101-Turing", students: 18 }] },
    { day: "Juma", slots: [{ group: "FE-101 (Frontend Intensiv)", time: "14:00 - 16:00", room: "101-Turing", students: 20 }, { group: "FND-401 (Foundation C++)", time: "16:30 - 18:00", room: "202-Al-Xorazmiy", students: 18 }] },
    { day: "Shanba", slots: [{ group: "FE-102 (Next.js Pro)", time: "16:30 - 18:30", room: "101-Turing", students: 18 }] },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Haftalik Dars Jadvalim
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Mentorning shaxsiy ish tartibi va dars xonalari
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {weeklySchedule.map((dayData, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">{dayData.day}</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400">
                {dayData.slots.length} ta dars
              </span>
            </div>

            <div className="space-y-3">
              {dayData.slots.map((s, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-950 dark:text-purple-200">{s.group}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 space-y-1">
                    <div className="flex items-center gap-1 font-mono font-bold text-purple-600 dark:text-purple-400">
                      <Clock className="w-3.5 h-3.5" /> {s.time}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {s.room}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> {s.students} nafar talaba
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
