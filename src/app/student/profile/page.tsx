"use client";

import React, { useState } from "react";
import {
  User, ShieldCheck, Lock, Award, Download,
  Printer, X, Eye, EyeOff, Save, CheckCircle2, HeartHandshake
} from "lucide-react";

export default function StudentProfilePage() {
  const [isParentMode, setIsParentMode] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordSuccess(true);
    setPasswordData({ oldPassword: "", newPassword: "", confirmPassword: "" });
    setTimeout(() => setPasswordSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Mening Profilim va Sertifikat
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Shaxsiy ma'lumotlar, ota-ona rejimi va bitiruv sertifikati
          </p>
        </div>

        {/* Ota-ona rejimi tugmasi */}
        <button
          onClick={() => setIsParentMode(!isParentMode)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 border cursor-pointer ${
            isParentMode
              ? "bg-purple-600 text-white border-purple-600 shadow-md"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800"
          }`}
        >
          <HeartHandshake className="w-4 h-4 text-pink-500" />
          {isParentMode ? "Ota-ona Rejimi: Yoqilgan" : "Ota-ona Rejimiga O'tish"}
        </button>
      </div>

      {isParentMode && (
        <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-500/30 text-purple-900 dark:text-purple-200 text-xs flex items-center gap-3">
          <HeartHandshake className="w-5 h-5 text-purple-600 shrink-0" />
          <div>
            <strong>Ota-ona rejimi faollashtirildi:</strong> Siz farzandingiz Anvar Saidovning davomatini (98%), so'nggi baholarini (95 ball) va to'lovlarini (Qarzdorlik yo'q) to'liq kuzatishingiz mumkin.
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Shaxsiy Ma'lumotlar */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100 dark:border-slate-800">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=AnvarSaidov"
              alt=""
              className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 dark:border-slate-700"
            />
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Anvar Saidov</h3>
              <p className="text-xs text-pink-600 dark:text-pink-400 font-semibold">
                FE-101 (Frontend Intensiv Guruhi)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Telefon:</span>
              <span className="font-mono font-medium text-slate-800 dark:text-slate-200">+998 93 111 00 01</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Email:</span>
              <span className="font-mono font-medium text-slate-800 dark:text-slate-200">student1@edupro.uz</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Ota-ona Ismi:</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">Murod Saidov</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Ota-ona Telefoni:</span>
              <span className="font-mono font-medium text-slate-800 dark:text-slate-200">+998 90 111 00 01</span>
            </div>
            <div className="col-span-2">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Manzil:</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">Toshkent sh., Yunusobod 1-mavze</span>
            </div>
          </div>

          {/* Sertifikat ko'rish kartochkasi */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-pink-600" />
              <div>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white">Kurs Bitiruv Sertifikati</h4>
                <p className="text-[11px] text-slate-500">Elektron verifikatsiyalangan QR kodli sertifikat</p>
              </div>
            </div>
            <button
              onClick={() => setShowCertificate(true)}
              className="px-3.5 py-1.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-xs shadow-md transition cursor-pointer"
            >
              Ko'rish & Yuklash
            </button>
          </div>
        </div>

        {/* Parolni Almashtirish */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Lock className="w-4 h-4 text-indigo-500" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Xavfsizlik: Parolni Yangilash</h3>
          </div>

          {passwordSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Parol muvaffaqiyatli yangilandi!
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="space-y-3">
            <div>
              <label className="text-[11px] font-bold uppercase text-slate-500">Amaldagi Parol</label>
              <input
                type="password"
                required
                value={passwordData.oldPassword}
                onChange={(e) => setPasswordData({ ...passwordData, oldPassword: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold uppercase text-slate-500">Yangi Parol</label>
              <input
                type="password"
                required
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold uppercase text-slate-500">Yangi Parolni Qaytarish</label>
              <input
                type="password"
                required
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer"
            >
              Parolni Saqlash
            </button>
          </form>
        </div>
      </div>

      {/* Rasmiy Sertifikat Modali */}
      {showCertificate && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-2xl w-full p-8 shadow-2xl relative border-8 border-indigo-100">
            <button
              onClick={() => setShowCertificate(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Sertifikat dizayni */}
            <div className="text-center space-y-6 py-6 px-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white font-black text-2xl flex items-center justify-center mx-auto shadow-lg">
                E
              </div>

              <div>
                <h4 className="text-xs uppercase font-extrabold tracking-widest text-indigo-600 mb-1">
                  EduPro IT Academy • O'quv Markazi
                </h4>
                <h2 className="text-3xl font-serif font-black tracking-wide text-slate-900">
                  SERTIFIKAT
                </h2>
                <p className="text-xs text-slate-400 italic mt-1">№ EP-2025-FE-001</p>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-500">Ushbu sertifikat tasdiqlaydiki,</p>
                <h3 className="text-2xl font-black text-slate-900 underline decoration-indigo-500 underline-offset-8">
                  Anvar Saidov
                </h3>
              </div>

              <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
                <strong>"Frontend React & Next.js Dasturlash"</strong> kursining barcha amaliy va nazariy
                modullarini <strong>95.2% (A'lo)</strong> natija bilan muvaffaqiyatli tamomladi.
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-slate-200 text-xs">
                <div className="text-left">
                  <div className="font-bold text-slate-900">Shohrux Fayzullayev</div>
                  <span className="text-[10px] text-slate-400">Bosh Mentor</span>
                </div>
                <div className="text-center font-mono text-[10px] text-slate-400">
                  Verifikatsiya: edupro.uz/cert/001
                </div>
                <div className="text-right">
                  <div className="font-bold text-slate-900">Rustam Karimov</div>
                  <span className="text-[10px] text-slate-400">Akademiya Direktori</span>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> Sertifikatni Chop Etish (PDF)
                </button>
                <button
                  onClick={() => setShowCertificate(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Yopish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
