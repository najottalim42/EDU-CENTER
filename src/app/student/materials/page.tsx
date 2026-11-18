"use client";

import React from "react";
import { BookOpen, FileText, Video, Link as LinkIcon, Download, ExternalLink } from "lucide-react";

export default function StudentMaterialsPage() {
  const materials = [
    {
      id: "mat_1",
      title: "React 18 & TypeScript Amaliy Qo'llanmasi (PDF)",
      description: "React komponentlarining hayot sikli, hooks va TypeScript integratsiyasi haqida to'liq konspekt",
      type: "PDF",
      url: "https://edupro.uz/materials/react-typescript-guide.pdf",
      size: "4.8 MB",
      date: "2025-03-20",
    },
    {
      id: "mat_2",
      title: "Redux Toolkit & Zustand Video Darslik",
      description: "Global state boshqaruvi bo'yicha 2 soatlik amaliy video kurs",
      type: "VIDEO",
      url: "https://youtube.com/watch?v=sample-redux-video",
      size: "2 soatlik video",
      date: "2025-03-23",
    },
    {
      id: "mat_3",
      title: "Next.js App Router Rasmiy Hujjati",
      description: "Server Actions, Metadata, Route Handlers bo'yicha to'liq qo'llanma",
      type: "LINK",
      url: "https://nextjs.org/docs",
      size: "Veb havola",
      date: "2025-03-25",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Dars Materiallari va Qo'llanmalar
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Mentor yuklagan barcha PDF fayllar, video darslar va konspektlar
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {materials.map((m) => (
          <div
            key={m.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                  {m.type}
                </span>
                <span className="text-xs text-slate-400 font-mono">{m.date}</span>
              </div>

              <div className="p-3 rounded-2xl bg-pink-50 dark:bg-pink-950/60 text-pink-600 w-fit mb-3">
                {m.type === "PDF" ? <FileText className="w-6 h-6" /> : m.type === "VIDEO" ? <Video className="w-6 h-6" /> : <LinkIcon className="w-6 h-6" />}
              </div>

              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">{m.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                {m.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">{m.size}</span>
              <a
                href={m.url}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-xs flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5" /> Yuklab Olish
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
