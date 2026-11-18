"use client";

import React, { useState, useEffect } from "react";
import {
  MessageSquare, Phone, Send, CheckCircle2, Clock,
  Trash2, Filter, Search, User, ArrowUpRight, Check,
  AlertCircle, Loader2, Sparkles, RefreshCw
} from "lucide-react";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"ALL" | "NEW" | "CONTACTED" | "RESOLVED">("ALL");
  const [search, setSearch] = useState("");

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/messages");
      const data = await res.json();
      if (data.success && data.messages) {
        setMessages(data.messages);
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) =>
          prev.map((m) => (m.id === id ? { ...m, status: newStatus } : m))
        );
      }
    } catch {
      alert("Statusni yangilashda xatolik");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Ushbu xabarni o'chirmoqchimisiz?")) return;
    try {
      const res = await fetch(`/api/messages/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => prev.filter((m) => m.id !== id));
      }
    } catch {
      alert("Xabarni o'chirishda xatolik");
    }
  };

  const filteredMessages = messages
    .filter((m) => {
      if (filter !== "ALL" && m.status !== filter) return false;
      if (search) {
        const q = search.toLowerCase();
        const nameMatch = m.fullName?.toLowerCase().includes(q);
        const phoneMatch = m.phone?.toLowerCase().includes(q);
        const msgMatch = m.message?.toLowerCase().includes(q);
        return nameMatch || phoneMatch || msgMatch;
      }
      return true;
    });

  const newCount = messages.filter((m) => m.status === "NEW").length;
  const contactedCount = messages.filter((m) => m.status === "CONTACTED").length;

  return (
    <div className="space-y-6">
      {/* Sarlavha */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Mehmon Murojaatlari va Xabarlari
            </h1>
            {newCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500 text-white font-extrabold text-xs animate-pulse">
                {newCount} ta yangi
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Sayt orqali mehmonlar qoldirgan barcha telefon raqamlar, kurs so'rovlari va xabarlar
          </p>
        </div>

        <button
          onClick={fetchMessages}
          className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-750 transition flex items-center gap-2 shadow-sm cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 text-indigo-500" /> Yangilash
        </button>
      </div>

      {/* Statistika kartochkalari */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-slate-400">Yangi Murojaatlar</span>
            <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-1">
              {newCount} ta
            </div>
            <span className="text-[11px] text-slate-400">Qo'ng'iroq kutilmoqda</span>
          </div>
          <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600">
            <MessageSquare className="w-6 h-6" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-slate-400">Bog'lanilganlar</span>
            <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">
              {contactedCount} ta
            </div>
            <span className="text-[11px] text-slate-400">Suhbatlashilgan mijozlar</span>
          </div>
          <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600">
            <Phone className="w-6 h-6" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-slate-400">Jami Murojaatlar</span>
            <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">
              {messages.length} ta
            </div>
            <span className="text-[11px] text-slate-400">Barcha kelib tushgan so'rovlar</span>
          </div>
          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Qidiruv va Filtrlar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Ism, telefon yoki xabar qidirish..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          {(["ALL", "NEW", "CONTACTED", "RESOLVED"] as const).map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 cursor-pointer ${
                filter === st
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200"
              }`}
            >
              {st === "ALL"
                ? "Barchasi"
                : st === "NEW"
                ? "Yangi Xabarlar"
                : st === "CONTACTED"
                ? "Bog'lanildi"
                : "Hal qilindi"}
            </button>
          ))}
        </div>
      </div>

      {/* Xabarlar Ro'yxati */}
      <div className="space-y-3">
        {loading ? (
          <div className="p-12 text-center text-slate-400 text-xs bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-indigo-500" />
            Xabarlar yuklanmoqda...
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-30 text-indigo-500" />
            Hozircha hech qanday murojaat topilmadi.
          </div>
        ) : (
          filteredMessages.map((msg) => {
            const isNew = msg.status === "NEW";
            const isContacted = msg.status === "CONTACTED";
            const cleanPhone = msg.phone?.replace(/[^0-9]/g, "");

            return (
              <div
                key={msg.id}
                className={`p-5 rounded-2xl bg-white dark:bg-slate-900 border transition-all duration-200 flex flex-col md:flex-row md:items-start justify-between gap-4 shadow-sm hover:shadow-md ${
                  isNew
                    ? "border-l-4 border-l-rose-500 border-slate-200/80 dark:border-slate-800"
                    : isContacted
                    ? "border-l-4 border-l-amber-500 border-slate-200/80 dark:border-slate-800"
                    : "border-l-4 border-l-emerald-500 border-slate-200/80 dark:border-slate-800"
                }`}
              >
                {/* Asosiy ma'lumot */}
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {msg.fullName}
                    </h3>

                    {/* Status Badge */}
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                        isNew
                          ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                          : isContacted
                          ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                          : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                      }`}
                    >
                      {isNew ? "Yangi Xabar" : isContacted ? "Bog'lanildi" : "Hal qilindi"}
                    </span>

                    {/* Kurs Badge */}
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                      {msg.course}
                    </span>
                  </div>

                  {/* Xabar matni */}
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                    "{msg.message}"
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 pt-1">
                    <span className="flex items-center gap-1 font-mono">
                      <Clock className="w-3.5 h-3.5" />
                      {msg.createdAt ? msg.createdAt.replace("T", " ").substring(0, 16) : "Hozirgina"}
                    </span>
                  </div>
                </div>

                {/* O'ng tomon: Qo'ng'iroq va harakatlar */}
                <div className="flex md:flex-col items-center md:items-end justify-between md:justify-start gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${msg.phone}`}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-sm transition flex items-center gap-1.5"
                      title="Qo'ng'iroq qilish"
                    >
                      <Phone className="w-3.5 h-3.5" /> {msg.phone}
                    </a>
                    {cleanPhone && (
                      <a
                        href={`https://t.me/+${cleanPhone}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-extrabold text-xs shadow-sm transition flex items-center gap-1"
                        title="Telegram orqali yozish"
                      >
                        <Send className="w-3 h-3" /> Telegram
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 mt-1">
                    {isNew && (
                      <button
                        onClick={() => handleUpdateStatus(msg.id, "CONTACTED")}
                        className="px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 hover:bg-amber-100 font-bold text-[11px] transition flex items-center gap-1 cursor-pointer"
                      >
                        <Check className="w-3 h-3" /> Bog'lanildi
                      </button>
                    )}
                    {isContacted && (
                      <button
                        onClick={() => handleUpdateStatus(msg.id, "RESOLVED")}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 font-bold text-[11px] transition flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3 h-3" /> Yozildi / Hal qilindi
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(msg.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                      title="O'chirish"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
