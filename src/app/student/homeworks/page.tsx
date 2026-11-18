"use client";

import React, { useState } from "react";
import {
  FileText, Send, CheckCircle2, Clock, ExternalLink,
  MessageSquare, Star, Sparkles, X
} from "lucide-react";

export default function StudentHomeworksPage() {
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [selectedHw, setSelectedHw] = useState<any>(null);
  const [submissionUrl, setSubmissionUrl] = useState("");
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const homeworks = [
    {
      id: "hw_1",
      title: "React Custom Hooks & Context API orqali Cart yaratish",
      description: "Elektron savdo do'koni uchun tovarlarni savatga qo'shish, o'chirish va narxlarni hisoblovchi Custom Hook yozing. Kodni GitHub'ga yuklang.",
      fileUrl: "https://edupro.uz/assignments/hw1-cart-guide.pdf",
      dueDate: "2025-03-31",
      maxScore: 100,
      status: "SUBMITTED",
      mySubmission: "https://github.com/anvarsaidov/react-custom-cart-hook",
      score: null,
      feedback: null,
    },
    {
      id: "hw_2",
      title: "Tailwind CSS bilan Responsive Dashboard Layout",
      description: "Mobile va Desktop uchun to'liq moslashuvchan Sidebar, Header va KPI kartochkalar yasang.",
      fileUrl: null,
      dueDate: "2025-03-27",
      maxScore: 100,
      status: "GRADED",
      mySubmission: "https://github.com/anvarsaidov/react-dashboard-hw2",
      score: 95,
      feedback: "Ajoyib bajarilgan! Responsive dizayn va dark mode juda yaxshi ishlagan.",
    },
  ];

  const handleSubmitAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedHw) {
      selectedHw.status = "SUBMITTED";
      selectedHw.mySubmission = submissionUrl;
    }
    setIsSubmitOpen(false);
    setSubmittedSuccess(true);
    setTimeout(() => setSubmittedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Uy Vazifalarim
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Vazifalar sharti, yechim yuklash va mentor fikrlari
        </p>
      </div>

      {submittedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> Yechimingiz mentorga muvaffaqiyatli topshirildi!
        </div>
      )}

      <div className="space-y-4">
        {homeworks.map((hw) => (
          <div
            key={hw.id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-pink-50 text-pink-600 dark:bg-pink-950 dark:text-pink-400">
                  FE-101
                </span>
                <span className="text-xs text-slate-400 font-mono">Muddat: {hw.dueDate}</span>
              </div>
              <span
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full w-fit ${
                  hw.status === "GRADED"
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"
                    : "bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400"
                }`}
              >
                {hw.status === "GRADED" ? `Baholandi: ${hw.score} / ${hw.maxScore}` : "Topshirilgan (Tekshirilmoqda)"}
              </span>
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{hw.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {hw.description}
              </p>
            </div>

            {/* Yechim holati */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Mening topshirgan yechimim:</span>
                <a
                  href={hw.mySubmission}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-indigo-600 dark:text-indigo-400 font-bold hover:underline flex items-center gap-1"
                >
                  GitHub Havolasi <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {hw.feedback && (
                <div className="pt-2 border-t border-slate-200/50 dark:border-slate-700/50">
                  <span className="text-slate-400 text-[11px] block mb-0.5">Mentor izohi:</span>
                  <p className="text-slate-700 dark:text-slate-200 font-medium italic">
                    "{hw.feedback}"
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              {hw.fileUrl ? (
                <a
                  href={hw.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-pink-600 dark:text-pink-400 hover:underline flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5" /> Topshiriq yo'riqnomasi (PDF)
                </a>
              ) : <div />}

              <button
                onClick={() => {
                  setSelectedHw(hw);
                  setSubmissionUrl(hw.mySubmission || "");
                  setIsSubmitOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-xs shadow-md transition flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Yechimni Yangilash / Qayta Topshirish
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Yechim Topsirish Modali */}
      {isSubmitOpen && selectedHw && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Yechimni Topshirish</h3>
              <button onClick={() => setIsSubmitOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitAssignment} className="space-y-4 mt-4">
              <div>
                <label className="text-xs font-bold text-slate-500">Vazifa:</label>
                <div className="font-bold text-xs text-slate-900 dark:text-white mt-0.5">{selectedHw.title}</div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">GitHub yoki Vercel Loyiha Havolasi</label>
                <input
                  type="url"
                  required
                  placeholder="https://github.com/username/project"
                  value={submissionUrl}
                  onChange={(e) => setSubmissionUrl(e.target.value)}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsSubmitOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-pink-600 hover:bg-pink-700 text-white rounded-xl shadow-md"
                >
                  Topshirish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
