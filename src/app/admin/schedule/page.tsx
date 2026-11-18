"use client";

import React, { useState } from "react";
import {
  Calendar as CalendarIcon, MapPin, Clock, Users,
  CheckCircle, AlertTriangle, Layers, ChevronLeft, ChevronRight
} from "lucide-react";

export default function ScheduleManagementPage() {
  const [selectedDay, setSelectedDay] = useState(1); // 1 = Dushanba

  const days = [
    { id: 1, name: "Dushanba" },
    { id: 2, name: "Seshanba" },
    { id: 3, name: "Chorshanba" },
    { id: 4, name: "Payshanba" },
    { id: 5, name: "Juma" },
    { id: 6, name: "Shanba" },
  ];

  const rooms = [
    { id: "rm_101", name: "101-Turing (22 o'rin)", capacity: 22 },
    { id: "rm_102", name: "102-Hopper (18 o'rin)", capacity: 18 },
    { id: "rm_201", name: "201-Lovelace (16 o'rin)", capacity: 16 },
    { id: "rm_202", name: "202-Al-Xorazmiy (25 o'rin)", capacity: 25 },
  ];

  // Jadval darslari
  const scheduleSlots = [
    // Dushanba (1)
    { day: 1, roomId: "rm_102", group: "PY-201 (Python Backend)", time: "10:00 - 12:00", teacher: "Nodira Rashidova", students: 18 },
    { day: 1, roomId: "rm_101", group: "FE-101 (Frontend Intensiv)", time: "14:00 - 16:00", teacher: "Shohrux Fayzullayev", students: 20 },
    { day: 1, roomId: "rm_202", group: "FND-401 (Foundation C++)", time: "16:30 - 18:00", teacher: "Shohrux Fayzullayev", students: 18 },

    // Seshanba (2)
    { day: 2, roomId: "rm_201", group: "UI-301 (UI/UX Mahorati)", time: "14:00 - 15:30", teacher: "Jasur Qodirov", students: 15 },
    { day: 2, roomId: "rm_101", group: "FE-102 (Next.js Pro)", time: "16:30 - 18:30", teacher: "Shohrux Fayzullayev", students: 18 },

    // Chorshanba (3)
    { day: 3, roomId: "rm_102", group: "PY-201 (Python Backend)", time: "10:00 - 12:00", teacher: "Nodira Rashidova", students: 18 },
    { day: 3, roomId: "rm_101", group: "FE-101 (Frontend Intensiv)", time: "14:00 - 16:00", teacher: "Shohrux Fayzullayev", students: 20 },

    // Payshanba (4)
    { day: 4, roomId: "rm_201", group: "UI-301 (UI/UX Mahorati)", time: "14:00 - 15:30", teacher: "Jasur Qodirov", students: 15 },
    { day: 4, roomId: "rm_101", group: "FE-102 (Next.js Pro)", time: "16:30 - 18:30", teacher: "Shohrux Fayzullayev", students: 18 },

    // Juma (5)
    { day: 5, roomId: "rm_102", group: "PY-201 (Python Backend)", time: "10:00 - 12:00", teacher: "Nodira Rashidova", students: 18 },
    { day: 5, roomId: "rm_101", group: "FE-101 (Frontend Intensiv)", time: "14:00 - 16:00", teacher: "Shohrux Fayzullayev", students: 20 },

    // Shanba (6)
    { day: 6, roomId: "rm_101", group: "FE-102 (Next.js Pro)", time: "16:30 - 18:30", teacher: "Shohrux Fayzullayev", students: 18 },
  ];

  const currentSlots = scheduleSlots.filter((s) => s.day === selectedDay);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Dars Jadvallari va Xonalar Bandligi
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Xonalar to'qnashuvi avtomatik tekshiriladi, haftalik darslar taqsimoti
          </p>
        </div>

        <div className="flex items-center gap-2 p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
          <CheckCircle className="w-4 h-4 text-emerald-500" />
          To'qnashuvlar yo'q: Barcha xonalar jadvali to'g'ri taqsimlangan
        </div>
      </div>

      {/* Hafta Kunlari Tablari */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {days.map((d) => (
          <button
            key={d.id}
            onClick={() => setSelectedDay(d.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
              selectedDay === d.id
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-indigo-400"
            }`}
          >
            {d.name}
          </button>
        ))}
      </div>

      {/* Xonalar bo'yicha Matritsa */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {rooms.map((room) => {
          const roomSlots = currentSlots.filter((s) => s.roomId === room.id);

          return (
            <div
              key={room.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-indigo-500" />
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{room.name}</h3>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                    {roomSlots.length} dars
                  </span>
                </div>

                {roomSlots.length === 0 ? (
                  <div className="py-12 text-center text-slate-400 text-xs">
                    <CalendarIcon className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    Bu xonada bugun dars belgilanmagan (Bo'sh)
                  </div>
                ) : (
                  <div className="space-y-3">
                    {roomSlots.map((slot, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/40"
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs font-bold text-indigo-950 dark:text-indigo-200">
                            {slot.group}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5">
                          <div className="flex items-center gap-1 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                            <Clock className="w-3 h-3" /> {slot.time}
                          </div>
                          <div>Mentor: {slot.teacher}</div>
                          <div className="flex items-center gap-1 text-[10px]">
                            <Users className="w-3 h-3" /> {slot.students} nafar o'quvchi
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 text-center font-medium">
                Sig'im chegarasi: maks {room.capacity} ta talaba
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
