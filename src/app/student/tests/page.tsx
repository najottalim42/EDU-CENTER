"use client";

import React, { useState, useEffect } from "react";
import {
  HelpCircle, Clock, CheckCircle2, XCircle, Award,
  Sparkles, ArrowRight, RotateCcw, AlertCircle
} from "lucide-react";

export default function StudentTestsPage() {
  const [isTestStarted, setIsTestStarted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1200); // 20 daqiqa (1200 soniya)
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [scoreResult, setScoreResult] = useState<{ score: number; total: number; passed: boolean } | null>(null);

  const testQuestions = [
    {
      id: 1,
      question: "React da useEffect hookining ikkinchi argumenti bo'sh massiv [] bo'lsa u qachon ishga tushadi?",
      options: [
        "Faqat komponent ilk bor render bo'lganda (mount holatida)",
        "Har safar istalgan state o'zgarganda",
        "Komponent faqat unmount bo'lganda",
        "Hech qachon ishga tushmaydi",
      ],
      correctIndex: 0,
      points: 10,
    },
    {
      id: 2,
      question: "TypeScript da 'unknown' va 'any' turlari o'rtasidagi asosiy farq nima?",
      options: [
        "Ikkalasi mutlaqo bir xil vazifani bajaradi",
        "'unknown' xavfsizroq bo'lib, uning xususiyatlariga murojaat qilishdan oldin turini tekshirish (type narrowing) talab etiladi",
        "'any' faqat matnli satrlar uchun ishlatiladi",
        "'unknown' faqat raqamlar bilan ishlaydi",
      ],
      correctIndex: 1,
      points: 10,
    },
    {
      id: 3,
      question: "React.memo funksiyasi nima maqsadda qo'llaniladi?",
      options: [
        "Barcha state va xotirani tozalash uchun",
        "Props lar o'zgarmaganda keraksiz qayta renderlarning oldini olish (memoizatsiya)",
        "Backend serverga avtomatik ma'lumot jo'natish uchun",
        "CSS stillarini dinamik yuklash uchun",
      ],
      correctIndex: 1,
      points: 10,
    },
  ];

  // Taymer hisobi
  useEffect(() => {
    let timer: any;
    if (isTestStarted && !isSubmitted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTestStarted && !isSubmitted) {
      handleFinishTest();
    }
    return () => clearInterval(timer);
  }, [isTestStarted, isSubmitted, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSelectAnswer = (qIndex: number, optionIndex: number) => {
    if (isSubmitted) return;
    setUserAnswers({ ...userAnswers, [qIndex]: optionIndex });
  };

  const handleFinishTest = () => {
    let correctCount = 0;
    let earnedPoints = 0;
    const totalPoints = testQuestions.reduce((acc, q) => acc + q.points, 0);

    testQuestions.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctIndex) {
        correctCount += 1;
        earnedPoints += q.points;
      }
    });

    const passed = earnedPoints >= totalPoints * 0.6;
    setScoreResult({ score: earnedPoints, total: totalPoints, passed });
    setIsSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Onlayn Testlar va Imtihonlar
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Jonli taymerli onlayn bilim tekshiruvi va avtomatik reyting ballari
          </p>
        </div>

        {isTestStarted && !isSubmitted && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-pink-50 dark:bg-pink-950/60 border border-pink-500/30 text-pink-600 dark:text-pink-400 font-mono font-extrabold text-sm animate-pulse">
            <Clock className="w-4 h-4" /> Qolgan vaqt: {formatTime(timeLeft)}
          </div>
        )}
      </div>

      {!isTestStarted ? (
        /* Testni boshlashdan oldingi taklif kartochkasi */
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl max-w-2xl mx-auto text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-pink-50 dark:bg-pink-950 text-pink-600 flex items-center justify-center mx-auto">
            <HelpCircle className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold font-mono px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-400">
              FE-101 • 1-Modul Oraliq Testi
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              JavaScript ES6+ va React Asoslari Bo'yicha Test
            </h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Test 3 ta savoldan iborat. Har bir to'g'ri javob uchun 10 ball beriladi. O'tish bali: 60%.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto text-left text-xs bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Savollar:</span>
              <strong className="text-slate-900 dark:text-white">3 ta savol</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Vaqt:</span>
              <strong className="text-slate-900 dark:text-white">20 daqiqa</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">O'tish bali:</span>
              <strong className="text-emerald-600">60%</strong>
            </div>
          </div>

          <button
            onClick={() => {
              setIsTestStarted(true);
              setTimeLeft(1200);
              setUserAnswers({});
              setIsSubmitted(false);
            }}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-bold text-sm shadow-xl shadow-pink-600/25 transition cursor-pointer"
          >
            Testni Boshlash (Taymer Ishga Tushadi) →
          </button>
        </div>
      ) : (
        /* Test savollari ekrani */
        <div className="space-y-6 max-w-3xl mx-auto">
          {isSubmitted && scoreResult && (
            <div className={`p-6 rounded-3xl border shadow-xl flex items-center justify-between gap-4 ${
              scoreResult.passed
                ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500/30 text-emerald-950 dark:text-emerald-200"
                : "bg-rose-50 dark:bg-rose-950/40 border-rose-500/30 text-rose-950 dark:text-rose-200"
            }`}>
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl ${scoreResult.passed ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}>
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base">
                    {scoreResult.passed ? "Tabriklaymiz! Test muvaffaqiyatli topshirildi!" : "Afsuski, o'tish baliga yetmadi."}
                  </h3>
                  <p className="text-xs mt-0.5 opacity-80">
                    Siz {scoreResult.total} balldan {scoreResult.score} ball to'pladingiz. (+{scoreResult.score} XP reytingingizga qo'shildi)
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsTestStarted(false);
                  setIsSubmitted(false);
                }}
                className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs font-bold shadow-sm"
              >
                Qayta sinash
              </button>
            </div>
          )}

          <div className="space-y-5">
            {testQuestions.map((q, qIdx) => {
              const isSelected = userAnswers[qIdx] !== undefined;

              return (
                <div
                  key={q.id}
                  className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-pink-50 text-pink-600 dark:bg-pink-950 dark:text-pink-400 font-mono">
                      Savol {qIdx + 1}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400">
                      {q.points} ball
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-relaxed">
                    {q.question}
                  </h3>

                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isChosen = userAnswers[qIdx] === optIdx;
                      let optionClasses = "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300";

                      if (isSubmitted) {
                        if (optIdx === q.correctIndex) {
                          optionClasses = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold";
                        } else if (isChosen && optIdx !== q.correctIndex) {
                          optionClasses = "border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-bold";
                        }
                      } else if (isChosen) {
                        optionClasses = "border-pink-500 bg-pink-50 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 font-bold shadow-sm";
                      }

                      return (
                        <div
                          key={optIdx}
                          onClick={() => handleSelectAnswer(qIdx, optIdx)}
                          className={`p-3.5 rounded-xl border transition flex items-center justify-between text-xs cursor-pointer ${optionClasses}`}
                        >
                          <span>{opt}</span>
                          {isSubmitted && optIdx === q.correctIndex && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          )}
                          {isSubmitted && isChosen && optIdx !== q.correctIndex && (
                            <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {!isSubmitted && (
            <div className="flex items-center justify-end gap-3 pt-4">
              <button
                onClick={handleFinishTest}
                className="px-8 py-3 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-bold text-xs shadow-xl shadow-pink-600/30 transition cursor-pointer"
              >
                Testni Yakunlash va Natijani Ko'rish →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
