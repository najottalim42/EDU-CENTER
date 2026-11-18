"use client";

import React, { useState } from "react";
import {
  BookmarkCheck, Plus, CheckCircle, Award,
  Sparkles, Save, X, Loader2
} from "lucide-react";

export default function TeacherGradesPage() {
  const [selectedGroup, setSelectedGroup] = useState("grp_fe101");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    studentId: "std_1",
    date: new Date().toISOString().split("T")[0],
    type: "LESSON",
    score: 95,
    maxScore: 100,
    comment: "A'lo darajada bajardi",
  });

  const students = [
    { id: "std_1", name: "Anvar Saidov", currentScore: "95 / 100", homeworkScore: "95 ball", testScore: "92 ball" },
    { id: "std_2", name: "Dilnoza Rahimova", currentScore: "82 / 100", homeworkScore: "80 ball", testScore: "85 ball" },
    { id: "std_3", name: "Jasur Bekmirzayev", currentScore: "88 / 100", homeworkScore: "85 ball", testScore: "90 ball" },
    { id: "std_4", name: "Madina Karimova", currentScore: "75 / 100", homeworkScore: "75 ball", testScore: "78 ball" },
    { id: "std_5", name: "Sardor Toshmatov", currentScore: "85 / 100", homeworkScore: "85 ball", testScore: "86 ball" },
  ];

  const handleAddGrade = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/grades", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          groupId: selectedGroup,
          ...formData,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setIsModalOpen(false);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch {
      alert("Bahoni saqlashda xatolik");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Baholash Jurnali (Elektron Jurnal)
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Darsdagi faollik, uy vazifasi va oraliq testlar bo'yicha ballar kiritish
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-lg shadow-purple-600/25 transition flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Yangi Baho Kiritish
        </button>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
          <CheckCircle className="w-4 h-4" /> Baho kiritildi va o'quvchi shaxsiy kabinetida darhol aks etdi!
        </div>
      )}

      {/* Baholar Jurnali Jadvali */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            FE-101 Guruhi — Joriy Modul Baholari
          </h3>
          <span className="text-xs font-bold text-purple-600 dark:text-purple-400 font-mono">
            React & Next.js Moduli
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="py-3 px-4">O'quvchi</th>
                <th className="py-3 px-4">Darsdagi Faollik</th>
                <th className="py-3 px-4">Uy Vazifasi</th>
                <th className="py-3 px-4">Oraliq Test</th>
                <th className="py-3 px-4">Umumiy Reyting</th>
                <th className="py-3 px-4 text-right">Amal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {students.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">{s.name}</td>
                  <td className="py-3 px-4">
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {s.currentScore}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono font-semibold text-emerald-600">
                    {s.homeworkScore}
                  </td>
                  <td className="py-3 px-4 font-mono font-semibold text-purple-600">
                    {s.testScore}
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                      A'lochi
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => {
                        setFormData({ ...formData, studentId: s.id });
                        setIsModalOpen(true);
                      }}
                      className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline cursor-pointer"
                    >
                      Baho qo'yish →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Baho qo'yish modali */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Baho Kiritish</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddGrade} className="space-y-4 mt-4">
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">O'quvchi</label>
                <select
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500">Baho Turi</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="LESSON">Darsdagi javob</option>
                    <option value="HOMEWORK">Uy vazifasi</option>
                    <option value="TEST">Oraliq test</option>
                    <option value="EXAM">Imtihon</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500">To'plangan Ball</label>
                  <input
                    type="number"
                    required
                    value={formData.score}
                    onChange={(e) => setFormData({ ...formData, score: Number(e.target.value) })}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Mentor Izohi</label>
                <textarea
                  rows={2}
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-md"
                >
                  Bahoni Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
