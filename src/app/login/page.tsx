"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck, Lock, Mail, Eye, EyeOff, ArrowRight,
  Sparkles, CheckCircle2, User, AlertCircle, Loader2
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@edupro.uz");
  const [password, setPassword] = useState("admin123");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Tezkor Demo Akkauntlar
  const demoAccounts = [
    {
      roleName: "Admin (Direktor)",
      email: "admin@edupro.uz",
      password: "admin123",
      role: "ADMIN",
      badge: "To'liq ruxsat",
      color: "bg-indigo-600 text-white",
    },
    {
      roleName: "Menejer",
      email: "manager@edupro.uz",
      password: "manager123",
      role: "MANAGER",
      badge: "Lidlar & Guruhlar",
      color: "bg-blue-600 text-white",
    },
    {
      roleName: "Kassir",
      email: "cashier@edupro.uz",
      password: "cashier123",
      role: "CASHIER",
      badge: "Moliya & Kassa",
      color: "bg-emerald-600 text-white",
    },
    {
      roleName: "O'qituvchi (Frontend)",
      email: "shohrux@edupro.uz",
      password: "teacher123",
      role: "TEACHER",
      badge: "Shohrux F.",
      color: "bg-purple-600 text-white",
    },
    {
      roleName: "O'quvchi",
      email: "student1@edupro.uz",
      password: "student123",
      role: "STUDENT",
      badge: "Anvar S.",
      color: "bg-pink-600 text-white",
    },
  ];

  const handleLogin = async (e?: React.FormEvent, customEmail?: string, customPassword?: string) => {
    if (e) e.preventDefault();
    setError(null);
    setLoading(true);

    const loginEmail = customEmail || email;
    const loginPass = customPassword || password;

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPass }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login yoki parol noto'g'ri");
      }

      // Rolga qarab panelga yo'naltirish
      const role = data.user.role;
      if (role === "ADMIN" || role === "MANAGER" || role === "CASHIER") {
        router.push("/admin");
      } else if (role === "TEACHER") {
        router.push("/teacher");
      } else {
        router.push("/student");
      }
    } catch (err: any) {
      setError(err.message || "Tizimga kirishda xatolik yuz berdi");
      setLoading(false);
    }
  };

  const selectDemoAccount = (acc: typeof demoAccounts[0]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    handleLogin(undefined, acc.email, acc.password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-4 md:p-8">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Chap qism: Kirish formasi */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-500/25">
              E
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">EduCRM Pro</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">EduPro IT Academy Avtomatlashtirilgan Tizimi</p>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Tizimga kirish</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Shaxsiy kabinetingizga kirish uchun ma'lumotlarni kiriting
            </p>
          </div>

          {error && (
            <div className="p-3.5 mb-5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-sm flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={(e) => handleLogin(e)} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Elektron Pochta
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@edupro.uz"
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-sm font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Parol
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-sm font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Tekshirilmoqda...
                </>
              ) : (
                <>
                  Kirish <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
              ← Bosh sahifaga qaytish
            </Link>
            <Link href="/docs" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
              API Swagger Hujjati
            </Link>
          </div>
        </div>

        {/* O'ng qism: 1-bosishda tezkor kirish kartochkalari */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-white">
            <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              Tezkor Sinov Rejimi
            </div>
            <h3 className="text-base font-bold text-white mb-1">
              Bir bosishda istalgan rolda kiring:
            </h3>
            <p className="text-xs text-slate-300 mb-4">
              Parollarni yodda tutish shart emas, quyidagi hisoblardan birini bosing:
            </p>

            <div className="space-y-2.5">
              {demoAccounts.map((acc, idx) => (
                <button
                  key={idx}
                  onClick={() => selectDemoAccount(acc)}
                  disabled={loading}
                  className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-indigo-400 transition flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg ${acc.color} flex items-center justify-center text-xs font-bold shrink-0`}>
                      {acc.role[0]}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white group-hover:text-indigo-200 transition">
                        {acc.roleName}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono">{acc.email}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-slate-200">
                    {acc.badge}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-xs flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Barcha test hisoblari bazada to'liq ma'lumotlar bilan bog'langan.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
