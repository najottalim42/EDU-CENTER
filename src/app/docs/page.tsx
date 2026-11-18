"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle, Code, ExternalLink, Globe, Lock, ShieldCheck } from "lucide-react";

export default function ApiDocsPage() {
  const [spec, setSpec] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedTag, setSelectedTag] = useState("All");

  useEffect(() => {
    fetch("/api/swagger")
      .then((res) => res.json())
      .then((data) => {
        setSpec(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Swagger yuklashda xatolik:", err);
        setLoading(false);
      });
  }, []);

  const endpoints = [
    { method: "POST", path: "/api/auth/login", tag: "Auth", desc: "Tizimga kirish (JWT token olish)", access: "Public" },
    { method: "GET", path: "/api/auth/me", tag: "Auth", desc: "Hozirgi foydalanuvchi ma'lumotlari", access: "Authenticated" },
    { method: "POST", path: "/api/auth/logout", tag: "Auth", desc: "Tizimdan chiqish (sessiya tozalash)", access: "Authenticated" },
    { method: "GET", path: "/api/admin/stats", tag: "Admin", desc: "Admin boshqaruv paneli umumiy statistikasi", access: "Admin, Manager" },
    { method: "GET", path: "/api/students", tag: "Students", desc: "O'quvchilar ro'yxati, filtr va qidiruv", access: "Admin, Manager, Teacher" },
    { method: "POST", path: "/api/students", tag: "Students", desc: "Yangi o'quvchi qo'shish", access: "Admin, Manager" },
    { method: "PUT", path: "/api/students/:id", tag: "Students", desc: "O'quvchi ma'lumotlarini tahrirlash", access: "Admin, Manager" },
    { method: "DELETE", path: "/api/students/:id", tag: "Students", desc: "O'quvchini tizimdan o'chirish", access: "Admin" },
    { method: "GET", path: "/api/teachers", tag: "Teachers", desc: "O'qituvchilar va ularning guruhlari", access: "Admin, Manager" },
    { method: "POST", path: "/api/teachers", tag: "Teachers", desc: "Yangi o'qituvchi ro'yxatga olish", access: "Admin" },
    { method: "GET", path: "/api/courses", tag: "Academic", desc: "Barcha kurslar va o'quv dasturlari", access: "Barcha rollar" },
    { method: "POST", path: "/api/courses", tag: "Academic", desc: "Yangi kurs yaratish", access: "Admin" },
    { method: "GET", path: "/api/groups", tag: "Academic", desc: "Guruhlar, dars vaqtlari va xonalar", access: "Barcha rollar" },
    { method: "POST", path: "/api/groups", tag: "Academic", desc: "Yangi guruh ochish", access: "Admin, Manager" },
    { method: "POST", path: "/api/attendance", tag: "Attendance", desc: "Davomat belgilash (Keldi/Kelmadi/Kechikdi)", access: "Teacher, Admin" },
    { method: "POST", path: "/api/grades", tag: "Academic", desc: "Baholash jurnaliga baho kiritish", access: "Teacher" },
    { method: "GET", path: "/api/finance/payments", tag: "Finance", desc: "To'lovlar ro'yxati va kvitansiyalar", access: "Admin, Cashier" },
    { method: "POST", path: "/api/finance/payments", tag: "Finance", desc: "To'lov qabul qilish va qarzni kamaytirish", access: "Admin, Cashier" },
    { method: "GET", path: "/api/leads", tag: "CRM Leads", desc: "Lidlar CRM voronkasi (Kanban)", access: "Admin, Manager" },
    { method: "PATCH", path: "/api/leads/:id", tag: "CRM Leads", desc: "Lid statusini yangilash (bosqich almashtirish)", access: "Admin, Manager" },
  ];

  const filteredEndpoints = selectedTag === "All" ? endpoints : endpoints.filter((e) => e.tag === selectedTag);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Yuqori Panel */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm text-indigo-600 dark:text-indigo-400 hover:underline mb-2 font-medium"
            >
              <ArrowLeft className="w-4 h-4" /> Boshqaruv paneliga qaytish
            </Link>
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-500/20">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">EduCRM Pro — REST API Swagger Hujjati</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  OpenAPI 3.0 standarti bo'yicha markazlashtirilgan backend API xizmatlari
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/api/swagger"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 text-sm font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm hover:bg-slate-50 dark:hover:bg-slate-750 flex items-center gap-2"
            >
              <Code className="w-4 h-4 text-indigo-500" />
              OpenAPI JSON ko'rish
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>
        </div>

        {/* Filtr teglari */}
        <div className="flex flex-wrap gap-2">
          {["All", "Auth", "Students", "Teachers", "Academic", "Attendance", "Finance", "CRM Leads"].map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedTag === tag
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/25"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-400"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Endpoints Ro'yxati */}
        <div className="space-y-3">
          {filteredEndpoints.map((ep, i) => {
            const methodBg =
              ep.method === "GET"
                ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                : ep.method === "POST"
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                : ep.method === "PUT"
                ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                : ep.method === "PATCH"
                ? "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
                : "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20";

            return (
              <div
                key={i}
                className="p-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-1 text-xs font-mono font-bold rounded-md border ${methodBg}`}>
                    {ep.method}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-semibold">{ep.path}</span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded">
                        {ep.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{ep.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end md:self-center">
                  <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 bg-slate-50 dark:bg-slate-800/60 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700">
                    <Lock className="w-3 h-3 text-amber-500" />
                    {ep.access}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Xavfsizlik va RBAC eslatmasi */}
        <div className="p-5 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-transparent border border-indigo-500/20 rounded-2xl flex items-start gap-4">
          <ShieldCheck className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
          <div className="text-sm space-y-1">
            <h4 className="font-semibold text-indigo-950 dark:text-indigo-200">
              JWT va Rolga Asoslangan Ruxsat Nazorati (RBAC)
            </h4>
            <p className="text-slate-600 dark:text-slate-400">
              Barcha himoyalangan API nuqtalarida HTTP Authorization sarlavhasi (Bearer JWT Token) yoki xavfsiz HttpOnly Cookie sessiyasi tekshiriladi.
              Har bir foydalanuvchi faqat o'z roliga tegishli ma'lumotlarga kirish huquqiga ega.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
