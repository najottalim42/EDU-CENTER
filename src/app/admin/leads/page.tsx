"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles, Plus, Phone, MessageSquare, ArrowRight,
  CheckCircle, XCircle, Clock, ChevronRight, X, Loader2
} from "lucide-react";

export default function LeadsCrmPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    source: "TELEGRAM",
    status: "NEW",
    notes: "",
  });

  const fetchLeads = async () => {
    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      if (data.success) setLeads(data.leads);
      setLoading(false);
    } catch {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleStatusChange = async (leadId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        fetchLeads();
      }
    } catch {
      alert("Statusni o'zgartirishda xatolik");
    }
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setIsAddModalOpen(false);
        setFormData({ fullName: "", phone: "", source: "TELEGRAM", status: "NEW", notes: "" });
        fetchLeads();
      }
    } catch {
      alert("Lid qo'shishda xatolik");
    }
  };

  const columns = [
    { key: "NEW", title: "Yangi So'rovlar", color: "border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400" },
    { key: "CONTACTED", title: "Bog'lanildi", color: "border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400" },
    { key: "TRIAL_SCHEDULED", title: "Sinov Darsi", color: "border-purple-500 bg-purple-500/10 text-purple-600 dark:text-purple-400" },
    { key: "ENROLLED", title: "Yozildi (Muvaffaqiyatli)", color: "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    { key: "REJECTED", title: "Rad Etildi", color: "border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-400" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            CRM: Lidlar va Sotuv Voronkasi
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Mijozlar oqimi: yangi so'rovdan guruhga yozilishgacha bo'lgan bosqichlar
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 transition flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Yangi Lid Kiritish
        </button>
      </div>

      {/* Kanban Doskasi */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {columns.map((col) => {
          const colLeads = leads.filter((l) => l.status === col.key);

          return (
            <div
              key={col.key}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 flex flex-col min-h-[500px]"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-3">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${col.key === "NEW" ? "bg-blue-500" : col.key === "CONTACTED" ? "bg-amber-500" : col.key === "TRIAL_SCHEDULED" ? "bg-purple-500" : col.key === "ENROLLED" ? "bg-emerald-500" : "bg-rose-500"}`} />
                  <h3 className="font-bold text-xs text-slate-800 dark:text-slate-200">{col.title}</h3>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {colLeads.length}
                </span>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto">
                {loading ? (
                  <div className="text-center py-6 text-slate-400 text-xs">Yuklanmoqda...</div>
                ) : colLeads.length === 0 ? (
                  <div className="text-center py-8 text-slate-400 text-xs italic">
                    Ushbu bosqichda lid yo'q
                  </div>
                ) : (
                  colLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 hover:shadow-md transition space-y-2"
                    >
                      <div className="flex items-start justify-between">
                        <h4 className="font-bold text-xs text-slate-900 dark:text-white">{lead.fullName}</h4>
                        <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                          {lead.source}
                        </span>
                      </div>

                      <div className="text-[11px] font-mono font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                        <Phone className="w-3 h-3 text-slate-400" />
                        {lead.phone}
                      </div>

                      {lead.notes && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 italic bg-white dark:bg-slate-800 p-2 rounded-lg border border-slate-100 dark:border-slate-700">
                          "{lead.notes}"
                        </p>
                      )}

                      {/* Bosqichni almashtirish tugmalari */}
                      <div className="pt-2 border-t border-slate-200/50 dark:border-slate-700/50 flex items-center justify-between gap-1">
                        {col.key !== "NEW" && (
                          <button
                            onClick={() => handleStatusChange(lead.id, "NEW")}
                            className="text-[10px] font-bold text-slate-400 hover:text-slate-600"
                            title="Yangi bosqichga qaytarish"
                          >
                            ← Ortga
                          </button>
                        )}
                        {col.key === "NEW" && (
                          <button
                            onClick={() => handleStatusChange(lead.id, "CONTACTED")}
                            className="text-[10px] font-bold text-amber-600 ml-auto flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            Bog'lanildi →
                          </button>
                        )}
                        {col.key === "CONTACTED" && (
                          <button
                            onClick={() => handleStatusChange(lead.id, "TRIAL_SCHEDULED")}
                            className="text-[10px] font-bold text-purple-600 ml-auto flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            Sinov darsi →
                          </button>
                        )}
                        {col.key === "TRIAL_SCHEDULED" && (
                          <button
                            onClick={() => handleStatusChange(lead.id, "ENROLLED")}
                            className="text-[10px] font-bold text-emerald-600 ml-auto flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            Yozildi ✓
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Yangi Lid Modali */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Yangi Lid Qo'shish</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 mt-4">
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Mijoz Ismi va Familiyasi</label>
                <input
                  type="text"
                  required
                  placeholder="Jasurbek Ahmedov"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Telefon Raqami</label>
                <input
                  type="text"
                  required
                  placeholder="+998901234567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Qayerdan bildi (Manba)</label>
                <select
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="TELEGRAM">Telegram</option>
                  <option value="INSTAGRAM">Instagram Target</option>
                  <option value="WEBSITE">Veb-sayt</option>
                  <option value="RECOMMENDATION">Tavsiya / Do'sti orqali</option>
                  <option value="OUTDOOR">Tashqi reklama / Banner</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Izoh va Talablar</label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Frontend kechki guruhga qiziqmoqda"
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md"
                >
                  Lidni Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
