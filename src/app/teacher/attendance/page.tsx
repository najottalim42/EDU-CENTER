"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CheckSquare, Calendar, CheckCircle,
  Clock, Save, Sparkles, ArrowLeft, Loader2
} from "lucide-react";

function AttendanceContent() {
  const searchParams = useSearchParams();
  const groupIdFromUrl = searchParams.get("groupId");

  const [selectedGroup, setSelectedGroup] = useState(groupIdFromUrl || "grp_fe101");
  const [groupName, setGroupName] = useState<string | null>(null);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  // URL dan guruh ID kelsa, guruh nomini olish
  useEffect(() => {
    if (groupIdFromUrl) {
      setSelectedGroup(groupIdFromUrl);
      fetch("/api/groups")
        .then((r) => r.json())
        .then((data) => {
          if (data.success) {
            const g = data.groups?.find((gr: any) => gr.id === groupIdFromUrl);
            if (g) setGroupName(g.name);
          }
        })
        .catch(() => {});
    }
  }, [groupIdFromUrl]);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Talabalar davomat holati
  const [records, setRecords] = useState<Record<string, { status: "PRESENT" | "ABSENT" | "LATE" | "EXCUSED"; notes: string }>>({
    std_1: { status: "PRESENT", notes: "Faol qatnashdi" },
    std_2: { status: "PRESENT", notes: "" },
    std_3: { status: "PRESENT", notes: "" },
    std_4: { status: "LATE", notes: "15 daqiqa kechikdi" },
    std_5: { status: "EXCUSED", notes: "Olimpiada sababli" },
  });

  const students = [
    { id: "std_1", name: "Anvar Saidov", phone: "+998931110001" },
    { id: "std_2", name: "Dilnoza Rahimova", phone: "+998931110002" },
    { id: "std_3", name: "Jasur Bekmirzayev", phone: "+998931110003" },
    { id: "std_4", name: "Madina Karimova", phone: "+998931110004" },
    { id: "std_5", name: "Sardor Toshmatov", phone: "+998931110005" },
  ];

  // 1-bosishda barchasiga "Keldi" belgilash
  const markAllPresent = () => {
    const updated: typeof records = {};
    students.forEach((s) => {
      updated[s.id] = { status: "PRESENT", notes: "" };
    });
    setRecords(updated);
  };

  const updateStudentStatus = (studentId: string, status: "PRESENT" | "ABSENT" | "LATE" | "EXCUSED") => {
    setRecords({
      ...records,
      [studentId]: {
        ...(records[studentId] || { notes: "" }),
        status,
      },
    });
  };

  const updateStudentNotes = (studentId: string, notes: string) => {
    setRecords({
      ...records,
      [studentId]: {
        ...(records[studentId] || { status: "PRESENT" }),
        notes,
      },
    });
  };

  const handleSaveAttendance = async () => {
    setSaving(true);
    setSaveSuccess(false);

    try {
      const recordsArray = Object.entries(records).map(([studentId, data]) => ({
        studentId,
        status: data.status,
        notes: data.notes,
      }));

      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          groupId: selectedGroup,
          date,
          records: recordsArray,
          markedBy: "tch_1",
        }),
      });

      const resData = await res.json();
      if (resData.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch {
      alert("Davomatni saqlashda xatolik");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Orqaga qaytish */}
      <Link
        href="/teacher/groups"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-purple-600 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Guruhlarga qaytish
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Davomat Olish
            {groupName && <span className="text-purple-500 ml-2 text-xl">— {groupName}</span>}
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Har bir o'quvchiga "Keldi", "Kelmadi", "Kechikdi" yoki "Sababli" belgilang
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={markAllPresent}
            className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-bold hover:bg-emerald-100 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-emerald-500" />
            Hammasi Keldi (1-bosish)
          </button>
          <button
            onClick={handleSaveAttendance}
            disabled={saving}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-lg shadow-purple-600/25 transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saqlanmoqda..." : "Davomatni Tasdiqlash"}
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle className="w-4 h-4" /> Davomat muvaffaqiyatli saqlandi va markaziy bazaga kiritildi!
        </div>
      )}

      {/* Guruh va Sana tanlash */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-xs font-bold text-slate-500 uppercase">Guruh:</span>
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            className="px-3 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
          >
            <option value="grp_fe101">FE-101 (Frontend Intensiv)</option>
            <option value="grp_fe102">FE-102 (Next.js Pro)</option>
            <option value="grp_fnd401">FND-401 (Foundation C++))</option>
          </select>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-xs font-bold text-slate-500 uppercase">Dars Sanasi:</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-3 py-2 text-xs font-mono font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Davomat jadvali */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="py-3.5 px-4">O'quvchi</th>
                <th className="py-3.5 px-4 text-center">Davomat Holati (1 bosish)</th>
                <th className="py-3.5 px-4">Izoh / Sabab</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {students.map((s) => {
                const rec = records[s.id] || { status: "PRESENT", notes: "" };

                return (
                  <tr key={s.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900 dark:text-white">{s.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{s.phone}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateStudentStatus(s.id, "PRESENT")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                            rec.status === "PRESENT"
                              ? "bg-emerald-600 text-white shadow-sm"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200"
                          }`}
                        >
                          Keldi
                        </button>
                        <button
                          type="button"
                          onClick={() => updateStudentStatus(s.id, "ABSENT")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                            rec.status === "ABSENT"
                              ? "bg-rose-600 text-white shadow-sm"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200"
                          }`}
                        >
                          Kelmadi
                        </button>
                        <button
                          type="button"
                          onClick={() => updateStudentStatus(s.id, "LATE")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                            rec.status === "LATE"
                              ? "bg-amber-600 text-white shadow-sm"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200"
                          }`}
                        >
                          Kechikdi
                        </button>
                        <button
                          type="button"
                          onClick={() => updateStudentStatus(s.id, "EXCUSED")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                            rec.status === "EXCUSED"
                              ? "bg-blue-600 text-white shadow-sm"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200"
                          }`}
                        >
                          Sababli
                        </button>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <input
                        type="text"
                        placeholder="Izoh yozing..."
                        value={rec.notes}
                        onChange={(e) => updateStudentNotes(s.id, e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:ring-1 focus:ring-purple-500"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function FastAttendancePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-purple-500" /></div>}>
      <AttendanceContent />
    </Suspense>
  );
}
