"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles, ArrowRight, CheckCircle2, Star, ShieldCheck,
  BookOpen, Users, Phone, Mail, MapPin, Send, Clock,
  Calendar, Award, Laptop, Rocket, HeartHandshake, Check,
  ChevronRight, MessageSquare, Loader2
} from "lucide-react";

export default function GuestLandingPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    course: "Frontend React & Next.js Dasturlash",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const courses = [
    {
      id: "fe",
      name: "Frontend React & Next.js Dasturlash",
      duration: "6 oy",
      price: "1 400 000 so'm/oy",
      desc: "HTML, CSS, JavaScript ES6+, TypeScript, React 18, Next.js, Redux va Tailwind CSS. 4 ta real portfolio loyiha.",
      badge: "Eng ommabop",
      level: "Noldan professionalgacha",
    },
    {
      id: "py",
      name: "Python Backend & AI Dasturlash",
      duration: "6 oy",
      price: "1 500 000 so'm/oy",
      desc: "Python asoslari, OOP, Django REST Framework, PostgreSQL, Docker, Redis va AI modellarini integratsiya qilish.",
      badge: "Katta talab",
      level: "Noldan professionalgacha",
    },
    {
      id: "ui",
      name: "UI/UX Dizayn & Figma Pro",
      duration: "4 oy",
      price: "1 200 000 so'm/oy",
      desc: "Figma, UX tadqiqotlar, Wireframing, Web & Mobile interfeyslar dizayni, Design Systems va prototiplash.",
      badge: "Kreativ",
      level: "Boshlang'ich",
    },
    {
      id: "fnd",
      name: "Foundation: Dasturlash Asoslari & C++",
      duration: "3 oy",
      price: "900 000 so'm/oy",
      desc: "Algoritmik fikrlash, C++, ma'lumotlar tuzilmasi, kompyuter savodxonligi va muammolarni hal qilish mahorati.",
      badge: "Boshlovchilar uchun",
      level: "0 dan boshlash",
    },
    {
      id: "ds",
      name: "Data Science & Machine Learning",
      duration: "7 oy",
      price: "1 800 000 so'm/oy",
      desc: "Python for Data, Pandas, NumPy, Scikit-learn, Ma'lumotlarni vizualizatsiya qilish va neyron tarmoqlar.",
      badge: "Kelajak kasbi",
      level: "O'rta / Yuqori",
    },
  ];

  const mentors = [
    {
      name: "Shohrux Fayzullayev",
      role: "Senior Frontend Mentor",
      exp: "5+ yillik amaliy tajriba",
      bio: "Top fintech loyihalarda ishlab chiqqan, 150+ dan ortiq shogirdlari hozirda IT kompaniyalarda faoliyat yuritmoqda.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    },
    {
      name: "Nodira Rashidova",
      role: "Senior Python & AI Engineer",
      exp: "6 yillik tajriba, TATU Magistri",
      bio: "Katta yuklamali backend tizimlar va neyron tarmoqlar bo'yicha mutaxassis, xalqaro startaplar arxitektori.",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200",
    },
    {
      name: "Jasur Qodirov",
      role: "Lead UI/UX Designer",
      exp: "4+ yillik mahsulot dizayni tajribasi",
      bio: "10 dan ortiq mobil ilova va xalqaro veb-platformalar muallifi, Behance va Dribbble top dizayneri.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    },
  ];

  const reviews = [
    {
      name: "Anvar Saidov",
      course: "Frontend Kursi Bitiruvchisi",
      company: "Uzum Bank da Junior Dasturchi",
      text: "EduPro da 6 oy o'qib, o'z portfoliomni yig'dim. Darslar 100% amaliy bo'ldi. Kursni tugatishim bilanoq ishga qabul qilindim!",
      rating: 5,
    },
    {
      name: "Dilnoza Rahimova",
      course: "UI/UX Dizayn Bitiruvchisi",
      company: "EPAM Systems da Product Designer",
      text: "Figma va dizayn-tizimlar bo'yicha juda kuchli bilim oldim. Mentorlarimiz har bir vazifamizni batafsil tekshirib to'g'rilashdi.",
      rating: 5,
    },
    {
      name: "Jasurbek Ahmedov",
      course: "Python Backend Bitiruvchisi",
      company: "Payme loyihasida Backend Engineer",
      text: "PostgreSQL, Django va Docker bo'yicha haqiqiy korporativ darajadagi amaliyot berildi. Markazga katta rahmat!",
      rating: 5,
    },
  ];

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          course: formData.course,
          message: formData.message || "Kurs va sinov darsi haqida so'radi",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Xabar jo'natishda xatolik yuz berdi");
      }

      setIsSuccess(true);
      setFormData({
        fullName: "",
        phone: "",
        course: "Frontend React & Next.js Dasturlash",
        message: "",
      });
    } catch (err: any) {
      setErrorMessage(err.message || "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  const scrollToContact = (courseName?: string) => {
    if (courseName) {
      setFormData((prev) => ({ ...prev, course: courseName }));
    }
    const el = document.getElementById("contact-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* 1. YUQORI NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-purple-600 flex items-center justify-center font-black text-white text-2xl shadow-lg shadow-indigo-600/25">
              E
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight block leading-tight text-slate-900 dark:text-white">
                EduPro <span className="text-indigo-600 dark:text-indigo-400">Academy</span>
              </span>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                Zamonaviy Kasblar Markazi
              </span>
            </div>
          </div>

          {/* Menyu Bo'limlari */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            <a href="#about" className="hover:text-indigo-600 dark:hover:text-white transition">Markaz Haqida</a>
            <a href="#courses" className="hover:text-indigo-600 dark:hover:text-white transition">Kurslarimiz</a>
            <a href="#mentors" className="hover:text-indigo-600 dark:hover:text-white transition">Mentorlar</a>
            <a href="#reviews" className="hover:text-indigo-600 dark:hover:text-white transition">Natijalar</a>
            <a href="#contact-section" className="hover:text-indigo-600 dark:hover:text-white transition">Bog'lanish</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToContact()}
              className="hidden sm:inline-flex px-4 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-bold hover:bg-indigo-100 transition cursor-pointer"
            >
              Bepul Sinov Darsi
            </button>
            <Link
              href="/login"
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition flex items-center gap-1.5"
            >
              Tizimga Kirish (ERP / LMS) <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-24 bg-gradient-to-b from-indigo-50/50 via-white to-transparent dark:from-indigo-950/20 dark:via-slate-950 dark:to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Toshkentdagi Natijaga Yo'naltirilgan IT Akademiyasi
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight md:leading-tight">
              Kelajak Kasbini <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">Noldan Boshlab</span> Kuchli Mutaxassisgacha O'rganing
            </h1>

            <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Bizda quruq nazariya emas — 100% amaliyot, kuchli mentorlar nazorati, real loyihalar va ishga joylashish kafolati.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => scrollToContact()}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-xl shadow-indigo-600/30 transition flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
              >
                Bepul Sinov Darsiga Yozilish <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#courses"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-bold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition text-center shadow-sm"
              >
                Barcha Kurslar Ro'yxati
              </a>
            </div>

            {/* Raqamlarda bizning natijalar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 max-w-4xl mx-auto border-t border-slate-200/80 dark:border-slate-800/80">
              <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-800/60 backdrop-blur-sm">
                <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400 font-mono">500+</div>
                <div className="text-xs text-slate-500 font-semibold mt-1">Muvaffaqiyatli Bitiruvchilar</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-800/60 backdrop-blur-sm">
                <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-mono">92%</div>
                <div className="text-xs text-slate-500 font-semibold mt-1">Ishga Joylashish Ko'rsatkichi</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-800/60 backdrop-blur-sm">
                <div className="text-3xl font-black text-purple-600 dark:text-purple-400 font-mono">5+ Yil</div>
                <div className="text-xs text-slate-500 font-semibold mt-1">O'quv Markaz Tajribasi</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-800/60 backdrop-blur-sm">
                <div className="text-3xl font-black text-pink-600 dark:text-pink-400 font-mono">4 ta</div>
                <div className="text-xs text-slate-500 font-semibold mt-1">Zamonaviy iMac/PC Zallari</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MARKAZ HAQIDA VA TAJRIBALAR */}
      <section id="about" className="py-20 bg-white dark:bg-slate-900 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Nega Aynan EduPro Academy?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Zamonaviy Ta'limning Eng Yuqori Standartlari
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Biz shunchaki dars o'tmaymiz — talabani birinchi kundan boshlab haqiqiy dasturchilar muhitiga tushiramiz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-4 hover:shadow-xl transition duration-300">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                <Laptop className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">Eng Zamonaviy iMac va PC Jihozlar</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Har bir xonada yuqori tezlikdagi kompyuterlar, 4K ekranlar, qulay ish o'rindiqlari va yuqori tezlikdagi optik tolali internet mavjud.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-4 hover:shadow-xl transition duration-300">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                <Rocket className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">Real Loyihalar va Shaxsiy Portfolio</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Kurs davomida talabalar mustaqil elektron tijorat, CRM tizimlari va ilovalar yaratib, o'z GitHub portfoliolarini to'ldiradilar.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-4 hover:shadow-xl transition duration-300">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                <HeartHandshake className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">Karyera Markazi va Ish Kafolati</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Bitiruvchilarimizga rezyume tuzish, texnik va HR intervyulardan muvaffaqiyatli o'tish bo'yicha maxsus Karyera xizmati ko'maklashadi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. KURSLAR RO'YXATI */}
      <section id="courses" className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              O'quv Dasturlari
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Bozorda Eng Talab Yuqori Bo'lgan IT Kurslar
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              O'zingizga ma'qul yo'nalishni tanlang va bepul sinov darsiga yoziling
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course.id}
                className="p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-extrabold uppercase px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                      {course.badge}
                    </span>
                    <span className="text-xs text-slate-400 font-mono font-bold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {course.duration}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-2">
                    {course.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                    {course.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-slate-400 font-medium">Oylik to'lov:</span>
                    <span className="text-base font-black text-indigo-600 dark:text-indigo-400 font-mono">
                      {course.price}
                    </span>
                  </div>

                  <button
                    onClick={() => scrollToContact(course.name)}
                    className="w-full py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-indigo-600 dark:hover:bg-indigo-500 dark:hover:text-white font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    Ushbu Kursga Yozilish <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. YETAKCHI MENTORLAR */}
      <section id="mentors" className="py-20 bg-white dark:bg-slate-900 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Bizning Kuchimiz
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Katta Tajribaga Ega Amaliyotchi Mentorlar
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Sizga o'z sohasida ko'p yillik amaliy loyihalar yaratgan mutaxassislar dars berishadi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mentors.map((m, i) => (
              <div
                key={i}
                className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 text-center space-y-4 shadow-sm hover:shadow-md transition"
              >
                <img
                  src={m.avatar}
                  alt={m.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-indigo-500/20 shadow-lg"
                />
                <div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{m.name}</h3>
                  <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">{m.role}</p>
                  <span className="text-[11px] font-mono text-slate-400 block mt-1">{m.exp}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {m.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BITIRUVCHILAR FIKRLARI */}
      <section id="reviews" className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Haqiqiy Natijalar
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Bitiruvchilarimiz Nimalar Deyishadi?
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              O'quv markazimizni tamomlab, nufuzli kompaniyalarda ishlayotgan shogirdlarimiz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <div
                key={i}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(r.rating)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                    "{r.text}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <strong className="block text-xs font-extrabold text-slate-900 dark:text-white">
                    {r.name}
                  </strong>
                  <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold block">
                    {r.company}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {r.course}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. XABAR QOLDIRISH VA TELEFON FORMASI (LIDLARNI ADMINGA YUBORISH) */}
      <section id="contact-section" className="py-24 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Chap qism: Matn va ma'lumotlar */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
                <MessageSquare className="w-3.5 h-3.5" /> Bepul Maslahat Oling
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                IT Kasbini Tanlashda Ikkilanyapsizmi?
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed">
                Telefon raqamingiz va savolingizni qoldiring. Bizning bosh maslahatchimiz <strong>15 daqiqa ichida</strong> sizga qo'ng'iroq qiladi, qobiliyatlaringizga mos kursni tanlashga yordam beradi va <strong>bepul sinov darsiga</strong> ro'yxatga oladi.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/10 text-xs text-slate-300">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-indigo-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Qo'ng'iroq qiling:</span>
                    <strong className="text-white text-sm font-mono">+998 71 200 40 40</strong>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-indigo-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Manzilimiz:</span>
                    <strong className="text-white">Toshkent sh., Chilonzor tumani, Bunyodkor shoh ko'chasi 42-uy</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* O'ng qism: Mehmon Formasi */}
            <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-2xl text-slate-900 dark:text-white border border-white/10">
              <h3 className="text-xl font-extrabold mb-1">Xabar Qoldiring</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Ma'lumotlaringiz to'g'ridan-to'g'ri administrator kabinetiga yetkaziladi.
              </p>

              {isSuccess && (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-6 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Rahmat! Xabaringiz muvaffaqiyatli qabul qilindi.</strong>
                    <p className="mt-0.5 text-[11px] opacity-90">
                      Ma'lumotingiz o'quv markaz adminiga yetkazildi. Tez orada siz bilan bog'lanamiz!
                    </p>
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-rose-50 text-rose-600 text-xs font-semibold mb-4">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmitLead} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Ismingiz va Familiyangiz *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Masalan: Sardor Aliyev"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Telefon Raqamingiz *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+998 90 123 45 67"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Sizni Qiziqtirgan Kurs
                  </label>
                  <select
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                    <option value="Hali aniq emas / Maslahat kerak">Hali aniq emas / Bepul maslahat kerak</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Savolingiz yoki Xabaringiz (Ixtiyoriy)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Masalan: Kechki guruh bormi? Sinov darsi qachon?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-lg shadow-indigo-600/30 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Yuborilmoqda...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Xabarni Adminga Yuborish
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black flex items-center justify-center text-base">
              E
            </div>
            <div>
              <span className="font-extrabold text-sm text-white">EduPro IT Academy</span>
              <p className="text-[11px] text-slate-500">© 2025 Barcha huquqlar himoyalangan.</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-[11px] font-semibold">
            <Link href="/login" className="hover:text-white transition">ERP / LMS Tizimiga Kirish</Link>
            <Link href="/docs" className="hover:text-white transition">API Swagger</Link>
            <a href="#about" className="hover:text-white transition">Markaz Haqida</a>
            <a href="#contact-section" className="hover:text-white transition">Bog'lanish</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
