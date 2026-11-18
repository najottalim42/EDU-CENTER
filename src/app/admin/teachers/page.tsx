"use client";

import React, { useState, useEffect } from "react";
import {
  UserCheck, Plus, Search, DollarSign, Layers,
  Phone, Mail, CheckCircle, X, Loader2, Key, Copy, Eye, EyeOff
} from "lucide-react";

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [credentials, setCredentials] = useState<{ email: string; password: string } | null>(null);
  const [showFormPassword, setShowFormPassword] = useState(false);
  const [showCredPassword, setShowCredPassword] = useState(false);
  const [copied, setCopied] = useState(false);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    specialization: "",
    salaryType: "FIXED",
    salaryAmount: 10000000,
    bio: "",
  });

  const fetchTeachers = async () => {
    try {
      const res = await fetch("/api/teachers");
      const data = await res.json();
      if (data.success) setTeachers(data.teachers);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      password: "",
      specialization: "",
      salaryType: "FIXED",
      salaryAmount: 10000000,
      bio: "",
    });
    setShowFormPassword(false);
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/teachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setIsAddModalOpen(false);
        // Admin o'zi kiritgan parolni ko'rsatish
        setCredentials({
          email: formData.email,
          password: formData.password,
        });
        resetForm();
        fetchTeachers();
      } else {
        alert(data.error || "Xatolik yuz berdi");
      }
    } catch {
      alert("Server bilan bog'lanishda xatolik");
    }
  };

  const handleCopy = () => {
    if (credentials) {
      navigator.clipboard.writeText(
        `Email: ${credentials.email}\nParol: ${credentials.password}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const filtered = teachers.filter((t) => {
    const q = search.toLowerCase();
    const name = `${t.user?.firstName} ${t.user?.lastName}`.toLowerCase();
    return name.includes(q) || t.specialization?.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      {/* Sarlavha */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            O'qituvchilar va Mentorlar
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            O'quv markazining barcha mentorlari, guruhlari va oylik hisob-kitob stavkalari
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 w-40"
            />
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 transition flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Yangi O'qituvchi
          </button>
        </div>
      </div>

      {/* Kartochkalar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-3 text-center py-12 text-slate-400">
            <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-indigo-500" />
            Yuklanmoqda...
          </div>
        ) : filtered.length === 0 ? (
          <div className="col-span-3 text-center py-12 text-slate-400 text-sm">
            <UserCheck className="w-10 h-10 mx-auto mb-2 opacity-30" />
            O'qituvchilar topilmadi
          </div>
        ) : (
          filtered.map((t) => (
            <div
              key={t.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <img
                    src={t.user?.avatarUrl || "https://api.dicebear.com/7.x/avataaars/svg?seed=teacher"}
                    alt=""
                    className="w-12 h-12 rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {t.user?.firstName} {t.user?.lastName}
                    </h3>
                    <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                      {t.specialization}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs py-3 border-y border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-slate-500">
                    <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> Telefon:</span>
                    <span className="font-mono font-medium text-slate-800 dark:text-slate-200">{t.user?.phone}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-500">
                    <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> Email:</span>
                    <span className="font-mono font-medium text-slate-800 dark:text-slate-200 truncate max-w-[130px]">{t.user?.email}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-500">
                    <span className="flex items-center gap-1.5"><Layers className="w-3.5 h-3.5" /> Guruhlari:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{t.groupsCount} ta faol guruh</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-500">
                    <span className="flex items-center gap-1.5"><DollarSign className="w-3.5 h-3.5" /> Stavkasi:</span>
                    <span className="font-bold font-mono text-emerald-600 dark:text-emerald-400">
                      {t.salaryType === "FIXED"
                        ? `${(t.salaryAmount || 0).toLocaleString()} so'm`
                        : `${t.salaryAmount}%`}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 line-clamp-2">
                  {t.bio || "O'quv markazining yetakchi o'qituvchisi."}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-mono">
                  Qabul: {t.hiredAt?.split("T")[0] || "—"}
                </span>
                <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Faol
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ➕ Yangi O'qituvchi Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Yangi O'qituvchi Qo'shish
              </h3>
              <button
                onClick={() => { setIsAddModalOpen(false); resetForm(); }}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 mt-4">
              {/* Ism / Familiya */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500">Ism</label>
                  <input
                    type="text"
                    required
                    placeholder="Shohrux"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500">Familiya</label>
                  <input
                    type="text"
                    required
                    placeholder="Fayzullayev"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
              </div>

              {/* Telefon / Email */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500">Telefon</label>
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
                  <label className="text-[11px] font-bold uppercase text-slate-500">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="teacher@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
              </div>

              {/* Parol — admin o'zi kiritadi */}
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Parol</label>
                <div className="relative mt-1">
                  <Key className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showFormPassword ? "text" : "password"}
                    required
                    placeholder="O'qituvchi paroli..."
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-9 pr-9 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                  <button
                    type="button"
                    onClick={() => setShowFormPassword(!showFormPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showFormPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="text-[10px] text-slate-400 mt-1 ml-1">
                  O'qituvchi shu email va parol bilan tizimga kiradi
                </p>
              </div>

              {/* Mutaxassisligi */}
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Mutaxassisligi</label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Full-Stack React & Node.js"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              {/* Oylik */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500">Oylik Turi</label>
                  <select
                    value={formData.salaryType}
                    onChange={(e) => setFormData({ ...formData, salaryType: e.target.value })}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="FIXED">Fix Maosh (So'm)</option>
                    <option value="PERCENTAGE">Foiz stavkasi (%)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-500">
                    {formData.salaryType === "FIXED" ? "Maosh (So'm)" : "Foiz (%)"}
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.salaryAmount}
                    onChange={(e) => setFormData({ ...formData, salaryAmount: Number(e.target.value) })}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Bio (ixtiyoriy)</label>
                <textarea
                  rows={2}
                  placeholder="O'qituvchi haqida qisqacha ma'lumot..."
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => { setIsAddModalOpen(false); resetForm(); }}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ✅ Saqlangandan keyin kirish ma'lumotlari modal */}
      {credentials && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-emerald-200 dark:border-emerald-800">
            <div className="text-center mb-5">
              <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                O'qituvchi muvaffaqiyatli qo'shildi!
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Quyidagi kirish ma'lumotlarini o'qituvchiga yuboring
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400">Email / Login</label>
                <p className="text-sm font-bold text-slate-900 dark:text-white mt-1 font-mono bg-white dark:bg-slate-900 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                  {credentials.email}
                </p>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 flex items-center justify-between">
                  Parol
                  <button
                    onClick={() => setShowCredPassword(!showCredPassword)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    {showCredPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </label>
                <p className="text-sm font-bold font-mono text-indigo-600 dark:text-indigo-400 mt-1 bg-indigo-50 dark:bg-indigo-950/40 px-3 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800">
                  {showCredPassword ? credentials.password : "•".repeat(Math.min(credentials.password.length, 12))}
                </p>
              </div>
              <div className="text-[11px] text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 rounded-xl border border-amber-200 dark:border-amber-800">
                ⚠️ Bu ma'lumotlarni faqat o'qituvchiga yuboring. Kirish sahifasi: <strong>/login</strong>
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleCopy}
                className={`flex-1 py-2.5 text-xs font-bold rounded-xl border transition flex items-center justify-center gap-2 ${
                  copied
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <Copy className="w-3.5 h-3.5" />
                {copied ? "Nusxalandi ✓" : "Nusxalash"}
              </button>
              <button
                onClick={() => { setCredentials(null); setShowCredPassword(false); }}
                className="flex-1 py-2.5 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
