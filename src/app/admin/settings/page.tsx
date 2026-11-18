"use client";

import React, { useState } from "react";
import {
  Settings, Building2, ShieldCheck, History, Save,
  CheckCircle, Bell, Smartphone, Globe, Lock
} from "lucide-react";

export default function SettingsPage() {
  const [centerInfo, setCenterInfo] = useState({
    name: "EduPro IT Academy",
    phone: "+998 71 200 40 40",
    email: "info@edupro.uz",
    address: "Toshkent sh., Chilonzor tumani, Bunyodkor shoh ko'chasi 42-uy",
    director: "Rustam Karimov",
    smsSender: "EDUPRO",
    telegramBot: "@EduProAcademyBot",
  });

  const [saved, setSaved] = useState(false);

  const auditLogs = [
    { time: "Bugun 11:20", user: "Ziyoda Aliyeva (Kassir)", action: "CREATE", entity: "PAYMENT", desc: "Anvar Saidov uchun INV-2025-001 kvitansiya yaratildi (+1,400,000 so'm)", ip: "192.168.1.15" },
    { time: "Bugun 10:45", user: "Ziyoda Aliyeva (Kassir)", action: "CREATE", entity: "PAYMENT", desc: "Jasur Bekmirzayev uchun INV-2025-002 kvitansiya yaratildi (+2,800,000 so'm)", ip: "192.168.1.15" },
    { time: "Kecha 16:30", user: "Shohrux Fayzullayev (Mentor)", action: "UPDATE", entity: "ATTENDANCE", desc: "FE-101 guruhi bo'yicha davomat tasdiqlandi", ip: "192.168.1.20" },
    { time: "Kecha 14:00", user: "Malika Umarova (Menejer)", action: "UPDATE", entity: "LEAD", desc: "Bekzod Shukurov lidi 'Bog'lanildi' bosqichiga o'tkazildi", ip: "192.168.1.12" },
    { time: "2 kun oldin", user: "Rustam Karimov (Admin)", action: "CREATE", entity: "COURSE", desc: "Yangi kurs yaratildi: Python Backend & AI Dasturlash", ip: "192.168.1.10" },
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Markaz Sozlamalari va Tizim Audit Qaydlari
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          O'quv markazi rekvizitlari, xabarnoma shablonlari va xodimlar harakatlari xavfsizlik jurnali
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chap qism: Sozlamalar formasi */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Building2 className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">O'quv Markazi Rekvizitlari</h3>
          </div>

          {saved && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <CheckCircle className="w-4 h-4" /> Sozlamalar muvaffaqiyatli saqlandi!
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Markaz Nomi</label>
                <input
                  type="text"
                  value={centerInfo.name}
                  onChange={(e) => setCenterInfo({ ...centerInfo, name: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Direktor</label>
                <input
                  type="text"
                  value={centerInfo.director}
                  onChange={(e) => setCenterInfo({ ...centerInfo, director: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Aloqa Telefoni</label>
                <input
                  type="text"
                  value={centerInfo.phone}
                  onChange={(e) => setCenterInfo({ ...centerInfo, phone: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Email</label>
                <input
                  type="email"
                  value={centerInfo.email}
                  onChange={(e) => setCenterInfo({ ...centerInfo, email: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase text-slate-500">Manzil</label>
              <input
                type="text"
                value={centerInfo.address}
                onChange={(e) => setCenterInfo({ ...centerInfo, address: e.target.value })}
                className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">SMS Sender ID</label>
                <input
                  type="text"
                  value={centerInfo.smsSender}
                  onChange={(e) => setCenterInfo({ ...centerInfo, smsSender: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Telegram Bot</label>
                <input
                  type="text"
                  value={centerInfo.telegramBot}
                  onChange={(e) => setCenterInfo({ ...centerInfo, telegramBot: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>

            <div className="pt-3">
              <button
                type="submit"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/30 flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" /> Sozlamalarni Saqlash
              </button>
            </div>
          </form>
        </div>

        {/* O'ng qism: Xavfsizlik Audit Qaydlari */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <History className="w-5 h-5 text-indigo-500" />
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Audit Log (Kim Nima Qildi)</h3>
                <p className="text-[11px] text-slate-400">Tizim xavfsizligi va o'zgarishlar tarixi</p>
              </div>
            </div>

            <div className="space-y-3">
              {auditLogs.map((log, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 space-y-1"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-800 dark:text-slate-200">{log.user}</span>
                    <span className="text-slate-400 font-mono text-[10px]">{log.time}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{log.desc}</p>
                  <div className="text-[10px] text-slate-400 font-mono">IP: {log.ip}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Audit jurnali avtomatik yuritiladi va o'chirib bo'lmaydi.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
