"use client";

import React, { useState } from "react";
import {
  BookOpen, Plus, FileText, Video, Link as LinkIcon,
  Download, ExternalLink, X, CheckCircle
} from "lucide-react";

export default function TeacherMaterialsPage() {
  const [isAddOpen, setIsAddOpen] = useState(false);

  const materials = [
    {
      id: "mat_1",
      group: "FE-101",
      title: "React 18 & TypeScript Amaliy Qo'llanmasi (PDF)",
      type: "PDF",
      url: "https://edupro.uz/materials/react-typescript-guide.pdf",
      date: "2025-03-20",
      size: "4.8 MB",
    },
    {
      id: "mat_2",
      group: "FE-101",
      title: "Redux Toolkit & Zustand Video Darslik",
      type: "VIDEO",
      url: "https://youtube.com/watch?v=sample-redux-video",
      date: "2025-03-23",
      size: "2 soatlik amaliyot",
    },
    {
      id: "mat_3",
      group: "FE-102",
      title: "Next.js App Router & Server Actions Arxitekturasi",
      type: "LINK",
      url: "https://nextjs.org/docs",
      date: "2025-03-25",
      size: "Rasmiy documentation",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Dars Materiallari va Konspektlar
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            PDF qo'llanmalar, video yozuvlar va foydali havolalar bazasi
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-lg shadow-purple-600/25 transition flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Material Yuklash
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {materials.map((m) => (
          <div
            key={m.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400">
                  {m.group}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                  {m.type}
                </span>
              </div>

              <div className="flex items-start gap-3 my-2">
                <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 shrink-0">
                  {m.type === "PDF" ? <FileText className="w-5 h-5" /> : m.type === "VIDEO" ? <Video className="w-5 h-5" /> : <LinkIcon className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-bold text-xs text-slate-900 dark:text-white leading-snug">{m.title}</h3>
                  <span className="text-[11px] text-slate-400 mt-1 block">{m.size}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-mono text-[11px]">{m.date}</span>
              <a
                href={m.url}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
              >
                Ochish <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
