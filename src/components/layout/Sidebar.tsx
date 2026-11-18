"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, UserCheck, BookOpen, Layers,
  Calendar, CreditCard, Sparkles, CheckSquare, FileText,
  HelpCircle, Settings, Award, ShieldAlert, LogOut, X,
  BookmarkCheck, DollarSign, MessageSquare
} from "lucide-react";

interface SidebarProps {
  panelType: "admin" | "teacher" | "student";
  isOpen?: boolean;
  onClose?: () => void;
}

interface NavLink {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export default function Sidebar({ panelType, isOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  // Admin havolalari
  const adminLinks: NavLink[] = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "O'quvchilar", href: "/admin/students", icon: Users, badge: "20" },
    { label: "O'qituvchilar", href: "/admin/teachers", icon: UserCheck, badge: "3" },
    { label: "Kurslar & Dasturlar", href: "/admin/courses", icon: BookOpen },
    { label: "Guruhlar", href: "/admin/groups", icon: Layers, badge: "6" },
    { label: "Dars Jadvali & Xonalar", href: "/admin/schedule", icon: Calendar },
    { label: "Moliya & Kassa", href: "/admin/finance", icon: CreditCard },
    { label: "Lidlar (CRM)", href: "/admin/leads", icon: Sparkles, badge: "Yangi" },
    { label: "Murojaatlar (Xabarlar)", href: "/admin/messages", icon: MessageSquare, badge: "Yangi" },
    { label: "Davomat Nazorati", href: "/admin/attendance", icon: CheckSquare },
    { label: "Sozlamalar & Audit", href: "/admin/settings", icon: Settings },
  ];

  // O'qituvchi havolalari — faqat 3 ta asosiy bo'lim
  const teacherLinks: NavLink[] = [
    { label: "Guruhlarim", href: "/teacher/groups", icon: Layers },
    { label: "Davomat Olish", href: "/teacher/attendance", icon: CheckSquare },
    { label: "Uy Vazifalari", href: "/teacher/homeworks", icon: FileText },
  ];

  // O'quvchi havolalari
  const studentLinks: NavLink[] = [
    { label: "Asosiy Panel", href: "/student", icon: LayoutDashboard },
    { label: "Dars Jadvali", href: "/student/schedule", icon: Calendar },
    { label: "Vazifalarim", href: "/student/homeworks", icon: FileText, badge: "1 ta" },
    { label: "Baholar & Davomat", href: "/student/grades", icon: CheckSquare },
    { label: "Materiallar", href: "/student/materials", icon: BookOpen },
    { label: "Onlayn Testlar", href: "/student/tests", icon: HelpCircle },
    { label: "To'lovlar & Qarz", href: "/student/finance", icon: CreditCard },
    { label: "Reyting & Nishonlar", href: "/student/ranking", icon: Award },
    { label: "Mening Profilim", href: "/student/profile", icon: Settings },
  ];

  const currentLinks: NavLink[] =
    panelType === "admin" ? adminLinks : panelType === "teacher" ? teacherLinks : studentLinks;

  const panelBadge =
    panelType === "admin"
      ? { title: "Admin ERP", color: "from-indigo-600 to-indigo-800 text-white" }
      : panelType === "teacher"
      ? { title: "O'qituvchi LMS", color: "from-purple-600 to-purple-800 text-white" }
      : { title: "O'quvchi Portali", color: "from-pink-600 to-pink-800 text-white" };

  return (
    <>
      {/* Mobil orqa qora fon */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Logo va Panel Nomi */}
          <div className="h-16 px-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center font-black text-white text-base shadow-md shadow-indigo-500/20">
                E
              </div>
              <div>
                <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                  EduCRM Pro
                </span>
                <span className="block text-[10px] uppercase font-bold text-indigo-500 tracking-wider">
                  EduPro Academy
                </span>
              </div>
            </Link>

            {onClose && (
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 lg:hidden"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Panel roli indikatori */}
          <div className="px-4 pt-4 pb-2">
            <div className={`px-3 py-2 rounded-xl bg-gradient-to-r ${panelBadge.color} shadow-sm flex items-center justify-between`}>
              <span className="text-xs font-bold uppercase tracking-wider">{panelBadge.title}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          </div>

          {/* Menyu punktlari */}
          <nav className="px-3 py-2 space-y-1 overflow-y-auto max-h-[calc(100vh-210px)]">
            {currentLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/25"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400 dark:text-slate-500"}`} />
                    <span>{link.label}</span>
                  </div>
                  {link.badge && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Pastki qism: Tizim panellarini almashtirish & Chiqish */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-1">
          <div className="px-3 py-1 text-[10px] font-bold uppercase text-slate-400 tracking-wider">
            Panellarni almashtirish
          </div>
          <div className="grid grid-cols-3 gap-1">
            <Link
              href="/admin"
              className={`py-1.5 text-center rounded-lg text-[11px] font-bold transition ${
                panelType === "admin"
                  ? "bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400"
                  : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              Admin
            </Link>
            <Link
              href="/teacher"
              className={`py-1.5 text-center rounded-lg text-[11px] font-bold transition ${
                panelType === "teacher"
                  ? "bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400"
                  : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              Ustoz
            </Link>
            <Link
              href="/student"
              className={`py-1.5 text-center rounded-lg text-[11px] font-bold transition ${
                panelType === "student"
                  ? "bg-pink-100 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400"
                  : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              O'quvchi
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
