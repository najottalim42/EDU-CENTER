"use client";

import React, { useState, useEffect } from "react";
import {
  Layers, Plus, Users, Calendar, MapPin, User,
  Clock, CheckCircle, X, Loader2
} from "lucide-react";

export default function GroupsPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    courseId: "crs_fe",
    teacherId: "",
    roomId: "rm_101",
    startDate: new Date().toISOString().split("T")[0],
    capacity: 20,
  });

  const fetchData = async () => {
    try {
      const [grpRes, crsRes, tchRes] = await Promise.all([
        fetch("/api/groups"),
        fetch("/api/courses"),
        fetch("/api/teachers"),
      ]);
      const grpData = await grpRes.json();
      const crsData = await crsRes.json();
      const tchData = await tchRes.json();

      if (grpData.success) setGroups(grpData.groups);
      if (crsData.success) setCourses(crsData.courses);
      if (tchData.success) {
        setTeachers(tchData.teachers);
        // Birinchi o'qituvchini default tanlash
        if (tchData.teachers.length > 0) {
          setFormData(prev => ({ ...prev, teacherId: prev.teacherId || tchData.teachers[0].id }));
        }
      }
      setLoading(false);
    } catch {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setIsAddModalOpen(false);
        fetchData();
      }
    } catch {
      alert("Xatolik yuz berdi");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Guruhlar va O'quv Oqimlari
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Faol o'quv guruhlari, mentorlar, dars xonalari va sig'im holati
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 transition flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Yangi Guruh Ochish
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-3 text-center py-12 text-slate-400">
            <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-indigo-500" />
            Yuklanmoqda...
          </div>
        ) : (
          groups.map((g) => {
            const percentFilled = Math.round((g.studentsCount / g.capacity) * 100);
            return (
              <div
                key={g.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2.5 py-1 rounded-md">
                      {g.name}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                      {g.status}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                    {g.course?.name || "Kurs"}
                  </h3>

                  <div className="space-y-2 py-3 border-y border-slate-100 dark:border-slate-800 text-xs text-slate-500">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> Mentor:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {g.teacher?.user?.firstName} {g.teacher?.user?.lastName}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Xona:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{g.room?.name || "101-Turing"}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> Boshlanish:</span>
                      <span className="font-mono text-slate-800 dark:text-slate-200">{g.startDate}</span>
                    </div>
                  </div>

                  {/* Sig'im progress bari */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-[11px] mb-1.5 font-medium">
                      <span className="text-slate-500">O'quvchilar soni:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {g.studentsCount} / {g.capacity} ta ({percentFilled}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          percentFilled >= 90
                            ? "bg-rose-500"
                            : percentFilled >= 70
                            ? "bg-indigo-600"
                            : "bg-emerald-500"
                        }`}
                        style={{ width: `${Math.min(percentFilled, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono">
                    {g.schedules?.length || 3} kun/hafta
                  </span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline cursor-pointer">
                    Batafsil ko'rish →
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Yangi Guruh Modali */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Yangi Guruh Ochish</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 mt-4">
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Guruh Nomi</label>
                <input
                  type="text"
                  required
                  placeholder="FE-103 (React Yangi Oqim)"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500">Kursni Tanlang</label>
                  <select
                    value={formData.courseId}
                    onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500">Mentorni Tanlang</label>
                  <select
                    value={formData.teacherId}
                    onChange={(e) => setFormData({ ...formData, teacherId: e.target.value })}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {teachers.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.user?.firstName} {t.user?.lastName} ({t.specialization})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500">Xona</label>
                  <select
                    value={formData.roomId}
                    onChange={(e) => setFormData({ ...formData, roomId: e.target.value })}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="rm_101">101 - Alan Turing zali</option>
                    <option value="rm_102">102 - Grace Hopper zali</option>
                    <option value="rm_201">201 - Ada Lovelace zali</option>
                    <option value="rm_202">202 - Al-Xorazmiy zali</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500">Sig'imi (O'quvchi)</label>
                  <input
                    type="number"
                    required
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md"
                >
                  Guruhni Ochish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
