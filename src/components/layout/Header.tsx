"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Bell, Sun, Moon, Search, LogOut, User as UserIcon,
  CheckCircle, Shield, GraduationCap, Users, Menu, X, BookOpen
} from "lucide-react";

interface HeaderProps {
  userRole?: string;
  userName?: string;
  userEmail?: string;
  userAvatar?: string;
  onMenuToggle?: () => void;
}

export default function Header({
  userRole = "ADMIN",
  userName = "Rustam Karimov",
  userEmail = "admin@edupro.uz",
  userAvatar,
  onMenuToggle,
}: HeaderProps) {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState<"uz" | "ru" | "en">("uz");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    // Tizim mavzusini aniqlash
    if (typeof window !== "undefined") {
      const isDarkMode = document.documentElement.classList.contains("dark");
      setIsDark(isDarkMode);
    }

    // Bildirishnomalarni yuklash
    fetch("/api/notifications")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.notifications && data.notifications.length > 0) {
          setNotifications(data.notifications);
        } else {
          setNotifications([
            { id: "def_1", title: "Yangi to'lov qabul qilindi", message: "Anvar Saidov FE-101 uchun 1,400,000 so'm to'ladi", createdAt: new Date().toISOString() },
            { id: "def_2", title: "101-xonada dars 14:00 da", message: "FE-101 Frontend Intensiv darsi", createdAt: new Date().toISOString() },
          ]);
        }
      })
      .catch(() => {
        setNotifications([
          { id: "def_1", title: "Yangi to'lov qabul qilindi", message: "Anvar Saidov FE-101 uchun 1,400,000 so'm to'ladi", createdAt: new Date().toISOString() },
        ]);
      });
  }, []);

  const toggleTheme = () => {
    if (typeof window !== "undefined") {
      const html = document.documentElement;
      if (html.classList.contains("dark")) {
        html.classList.remove("dark");
        setIsDark(false);
      } else {
        html.classList.add("dark");
        setIsDark(true);
      }
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
    } catch {
      router.push("/login");
    }
  };

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-30 px-4 md:px-8 flex items-center justify-between">
      {/* Chap: Menu tugmasi va qidiruv */}
      <div className="flex items-center gap-3">
        {onMenuToggle && (
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-slate-400 w-64 md:w-80">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="O'quvchi, guruh yoki to'lov qidirish..."
            className="bg-transparent border-none outline-none text-xs text-slate-800 dark:text-slate-200 w-full placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* O'ng: Qo'shimcha boshqaruvlar */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Til tanlash */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 text-xs font-semibold">
          <button
            onClick={() => setLang("uz")}
            className={`px-2 py-1 rounded-md transition ${lang === "uz" ? "bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400" : "text-slate-500"}`}
          >
            UZ
          </button>
          <button
            onClick={() => setLang("ru")}
            className={`px-2 py-1 rounded-md transition ${lang === "ru" ? "bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400" : "text-slate-500"}`}
          >
            RU
          </button>
          <button
            onClick={() => setLang("en")}
            className={`px-2 py-1 rounded-md transition ${lang === "en" ? "bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400" : "text-slate-500"}`}
          >
            EN
          </button>
        </div>

        {/* Dark/Light mode toggle */}
        <button
          onClick={toggleTheme}
          title="Mavzuni o'zgartirish"
          className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
        >
          {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* API Docs havolasi */}
        <Link
          href="/docs"
          title="API Hujjati (Swagger)"
          className="hidden md:flex p-2 rounded-xl text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <BookOpen className="w-4 h-4" />
        </Link>

        {/* Bildirishnomalar */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-2 right-2 animate-ping" />
            <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-2 right-2" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-4 z-50">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold">Bildirishnomalar</h4>
                <span className="text-[10px] bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 font-bold px-2 py-0.5 rounded-full">
                  {notifications.length} ta
                </span>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto mt-2">
                {notifications.length === 0 ? (
                  <div className="py-4 text-center text-xs text-slate-400">Yangi bildirishnomalar yo'q</div>
                ) : (
                  notifications.map((n) => (
                    <div key={n.id} className="py-2.5 flex items-start gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{n.title}</p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{n.message}</p>
                        <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                          {n.createdAt ? n.createdAt.replace("T", " ").substring(0, 16) : "Hozirgina"}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Foydalanuvchi profili va menyu */}
        <div className="relative border-l border-slate-200 dark:border-slate-800 pl-3">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            {userAvatar ? (
              <img src={userAvatar} alt={userName} className="w-8 h-8 rounded-xl object-cover border border-indigo-500/20" />
            ) : (
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                {userName.charAt(0)}
              </div>
            )}
            <div className="text-left hidden md:block">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">{userName}</div>
              <div className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">{userRole}</div>
            </div>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2 z-50">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                <div className="text-xs font-bold text-slate-900 dark:text-white">{userName}</div>
                <div className="text-[11px] text-slate-400 truncate">{userEmail}</div>
              </div>
              <Link
                href="/login"
                className="w-full text-left px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg flex items-center gap-2"
              >
                <UserIcon className="w-3.5 h-3.5" /> Akkauntni almashtirish
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg flex items-center gap-2 cursor-pointer mt-1"
              >
                <LogOut className="w-3.5 h-3.5" /> Tizimdan chiqish
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
