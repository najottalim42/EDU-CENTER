"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  FileText, Plus, CheckCircle, Clock, ExternalLink,
  MessageSquare, Star, X, ArrowLeft, Loader2
} from "lucide-react";

function HomeworksContent() {
  const searchParams = useSearchParams();
  const groupIdFromUrl = searchParams.get("groupId");
  const [groupName, setGroupName] = useState<string | null>(null);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);

  const [reviewScore, setReviewScore] = useState(95);
  const [reviewFeedback, setReviewFeedback] = useState("Ajoyib ish! Kod toza va tushunarli yozilgan.");

  // Guruh nomini olish
  useEffect(() => {
    if (groupIdFromUrl) {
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

  const homeworks = [
    {
      id: "hw_1",
      group: "FE-101",
      title: "React Custom Hooks & Context API orqali Cart yaratish",
      dueDate: "2025-03-31",
      maxScore: 100,
      submissionsCount: 1,
      totalStudents: 5,
    },
    {
      id: "hw_2",
      group: "FE-101",
      title: "Tailwind CSS bilan Responsive Dashboard Layout",
      dueDate: "2025-03-27",
      maxScore: 100,
      submissionsCount: 2,
      totalStudents: 5,
    },
  ];

  const pendingSubmissions = [
    {
      id: "sub_3",
      studentName: "Anvar Saidov",
      homeworkTitle: "React Custom Hooks & Context API",
      group: "FE-101",
      submittedAt: "Bugun 11:30",
      contentUrl: "https://github.com/anvarsaidov/react-custom-cart-hook",
      status: "SUBMITTED",
    },
    {
      id: "sub_1",
      studentName: "Anvar Saidov",
      homeworkTitle: "Tailwind CSS Dashboard",
      group: "FE-101",
      submittedAt: "2 kun oldin",
      contentUrl: "https://github.com/anvarsaidov/react-dashboard-hw2",
      status: "GRADED",
      score: 95,
    },
  ];

  const handleGradeSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSubmission) {
      selectedSubmission.status = "GRADED";
      selectedSubmission.score = reviewScore;
    }
    setIsReviewModalOpen(false);
    alert("Topshiriq baholandi va talabaga yuborildi!");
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
            Uy Vazifalari
            {groupName && <span className="text-amber-500 ml-2 text-xl">— {groupName}</span>}
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Talabalar tomonidan topshirilgan vazifalarni tekshiring va baholang
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-lg shadow-purple-600/25 transition flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Yangi Vazifa Yaratish
        </button>
      </div>

      {/* Tekshirilishi kerak bo'lgan yechimlar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-500" /> Talabalar Tomonidan Topshirilgan Yechimlar
        </h3>

        <div className="space-y-3">
          {pendingSubmissions.map((sub) => (
            <div
              key={sub.id}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">{sub.studentName}</h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400">
                    {sub.group}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{sub.homeworkTitle}</p>
                <a
                  href={sub.contentUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 mt-1 font-mono"
                >
                  GitHub Loyiha Havolasi <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="flex items-center gap-3">
                {sub.status === "GRADED" ? (
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4" /> Baholangan: {sub.score} ball
                  </span>
                ) : (
                  <button
                    onClick={() => {
                      setSelectedSubmission(sub);
                      setIsReviewModalOpen(true);
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-sm transition cursor-pointer"
                  >
                    Tekshirish & Baholash
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Guruhlar bo'yicha e'lon qilingan vazifalar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-4">
          Faol Uy Vazifalari Ro'yxati
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {homeworks.map((hw) => (
            <div
              key={hw.id}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                  {hw.group}
                </span>
                <span className="text-xs text-slate-400 font-mono">Muddat: {hw.dueDate}</span>
              </div>
              <h4 className="font-bold text-xs text-slate-900 dark:text-white">{hw.title}</h4>
              <div className="text-xs text-slate-500 flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                <span>Topshirdi: <strong>{hw.submissionsCount} / {hw.totalStudents} talaba</strong></span>
                <span className="font-mono text-purple-600 dark:text-purple-400 font-bold">Maks: {hw.maxScore} ball</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Baholash va Fikr bildirish Modali */}
      {isReviewModalOpen && selectedSubmission && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Topshiriqni Baholash</h3>
              <button onClick={() => setIsReviewModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleGradeSubmission} className="space-y-4 mt-4">
              <div>
                <label className="text-xs text-slate-500">Talaba:</label>
                <div className="font-bold text-sm text-slate-900 dark:text-white">{selectedSubmission.studentName}</div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Baho (0 dan 100 gacha)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  required
                  value={reviewScore}
                  onChange={(e) => setReviewScore(Number(e.target.value))}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Mentor Fikri (Feedback)</label>
                <textarea
                  rows={3}
                  value={reviewFeedback}
                  onChange={(e) => setReviewFeedback(e.target.value)}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-md"
                >
                  Bahoni Tasdiqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TeacherHomeworksPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-amber-500" /></div>}>
      <HomeworksContent />
    </Suspense>
  );
}
