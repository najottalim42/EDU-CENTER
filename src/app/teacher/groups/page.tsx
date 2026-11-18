"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Layers, Users, Calendar, MapPin,
  Clock, CheckSquare, FileText, Loader2
} from "lucide-react";

export default function TeacherGroupsPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [teacherId, setTeacherId] = useState<string | null>(null);

  // Joriy o'qituvchini aniqlash
  useEffect(() => {
    const fetchMe = async () => {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (data.success && data.user) {
          setTeacherId(data.user.teacherId || null);
          fetchGroups(data.user.teacherId);
        } else {
          fetchGroups(null);
        }
      } catch {
        fetchGroups(null);
      }
    };
    fetchMe();
  }, []);

  const fetchGroups = async (tchId: string | null) => {
    try {
      const res = await fetch("/api/groups");
      const data = await res.json();
      if (data.success) {
        const allGroups = data.groups || [];
        const myGroups = tchId
          ? allGroups.filter((g: any) => g.teacherId === tchId || g.teacher?.id === tchId)
          : allGroups;

        setGroups(myGroups);
        if (myGroups.length > 0) {
          setSelectedGroupId(myGroups[0].id);
        }
      }
      setLoading(false);
    } catch {
      setLoading(false);
    }
  };

  const selectedGroup = groups.find((g) => g.id === selectedGroupId);
  const getStudentCount = (g: any) => g.studentsCount || g.studentIds?.length || 0;

  return (
    <div className="space-y-6">
      {/* Sarlavha */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Mening Guruhlarim
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Guruhni tanlang, so'ng davomat oling yoki uy vazifalarini tekshiring
        </p>
      </div>

      {loading ? (
        <div className="text-center py-16 text-slate-400">
          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-purple-500" />
          Guruhlar yuklanmoqda...
        </div>
      ) : groups.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <Layers className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">Sizga biriktirilgan guruh yo'q</p>
          <p className="text-xs text-slate-400 mt-1">Admin guruh ochib, sizni o'qituvchi sifatida tanlaydi</p>
        </div>
      ) : (
        <>
          {/* Guruh kartochkalari */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {groups.map((g) => (
              <div
                key={g.id}
                onClick={() => setSelectedGroupId(g.id)}
                className={`p-4 rounded-2xl border transition cursor-pointer ${
                  selectedGroupId === g.id
                    ? "bg-purple-50/60 dark:bg-purple-950/40 border-purple-500 shadow-md ring-2 ring-purple-500/20"
                    : "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-purple-300"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400">
                    {g.name}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                    {getStudentCount(g)} ta talaba
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
                  {g.course?.name || "Kurs"}
                </h3>
                <div className="text-xs text-slate-500 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    Xona: {g.room?.name || g.roomId || "—"}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    Boshlanish: {g.startDate?.split("T")[0] || "—"}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    O'quvchilar: {getStudentCount(g)} / {g.capacity || 20}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tanlangan guruh uchun amallar */}
          {selectedGroup && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
              {/* Guruh sarlavhasi */}
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {selectedGroup.name} — {selectedGroup.course?.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {getStudentCount(selectedGroup)} nafar o'quvchi
                  </p>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                  selectedGroup.status === "ACTIVE"
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                    : "bg-slate-100 text-slate-500"
                }`}>
                  {selectedGroup.status === "ACTIVE" ? "Faol" : "Yakunlangan"}
                </span>
              </div>

              {/* Jadval ma'lumotlari */}
              <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-slate-100 dark:border-slate-800">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Xona</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                    {selectedGroup.room?.name || selectedGroup.roomId || "—"}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Boshlanish</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                    {selectedGroup.startDate?.split("T")[0] || "—"}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">O'quvchilar</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                    {getStudentCount(selectedGroup)} / {selectedGroup.capacity || 20}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Kurs</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-1 truncate">
                    {selectedGroup.course?.name || "—"}
                  </p>
                </div>
              </div>

              {/* Dars jadvali */}
              {selectedGroup.schedules && selectedGroup.schedules.length > 0 && (
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                  <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Dars Jadvali</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedGroup.schedules.map((s: any, i: number) => {
                      const days = ["Yak", "Du", "Se", "Chor", "Pay", "Shan", "Yak"];
                      return (
                        <div key={i} className="flex items-center gap-1.5 text-xs bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 px-3 py-1.5 rounded-full">
                          <Clock className="w-3 h-3" />
                          {days[s.dayOfWeek] || s.dayOfWeek} — {s.startTime}–{s.endTime}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Asosiy amallar: Davomat va Uy Vazifasi */}
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                <Link
                  href={`/teacher/attendance?groupId=${selectedGroup.id}`}
                  className="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-lg shadow-purple-600/20 transition"
                >
                  <CheckSquare className="w-5 h-5" />
                  Davomat Olish
                </Link>
                <Link
                  href={`/teacher/homeworks?groupId=${selectedGroup.id}`}
                  className="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-lg shadow-amber-500/20 transition"
                >
                  <FileText className="w-5 h-5" />
                  Uy Vazifalarini Tekshirish
                </Link>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
