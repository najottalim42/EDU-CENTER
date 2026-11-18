"use client";

import React from "react";
import { Trophy, Award, Flame, Sparkles, Star, ShieldCheck } from "lucide-react";

export default function StudentRankingPage() {
  const leaderboard = [
    { rank: 1, name: "Anvar Saidov (Siz)", xp: 1450, streak: 14, badges: 5, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AnvarSaidov", isMe: true },
    { rank: 2, name: "Jasur Bekmirzayev", xp: 1320, streak: 12, badges: 4, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=JasurBekmirzayev", isMe: false },
    { rank: 3, name: "Shahzod Alimov", xp: 1280, streak: 10, badges: 4, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ShahzodAlimov", isMe: false },
    { rank: 4, name: "Madina Karimova", xp: 1150, streak: 8, badges: 3, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MadinaKarimova", isMe: false },
    { rank: 5, name: "Dilnoza Rahimova", xp: 980, streak: 5, badges: 2, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DilnozaRahimova", isMe: false },
  ];

  const badges = [
    { name: "Frontend Pro", desc: "React bo'yicha barcha vazifalarni 90+ ballga bajardi", icon: "🚀", earned: true },
    { name: "14 Kunlik Streak", desc: "14 kun davomida birorta ham dars qoldirmadi", icon: "🔥", earned: true },
    { name: "A'lochi Dasturchi", desc: "Oraliq testdan 100% natija ko'rsatdi", icon: "🎯", earned: true },
    { name: "Guruh Yetakchisi", desc: "Leaderboardda 1-o'rinni egalladi", icon: "👑", earned: true },
    { name: "Clean Code Ustasi", desc: "Topshiriq kodi toza arxitektura bilan yozildi", icon: "✨", earned: true },
    { name: "Bitiruvchi (Kelgusida)", desc: "Kursni muvaffaqiyatli tamomlash", icon: "🎓", earned: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Gamifikatsiya, Reyting va Nishonlar
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Faollik ballari (XP), uzluksiz davomat (streak) va guruh peshqadamlari
        </p>
      </div>

      {/* Nishonlar (Badges) Kolleksiyasi */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Award className="w-4 h-4 text-pink-500" /> Erishilgan Yutuqlar va Nishonlar
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {badges.map((b, i) => (
            <div
              key={i}
              className={`p-3.5 rounded-2xl border text-center transition flex flex-col items-center justify-between ${
                b.earned
                  ? "bg-gradient-to-b from-pink-50/50 to-purple-50/50 dark:from-pink-950/20 dark:to-purple-950/20 border-pink-500/30 shadow-sm"
                  : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-40 grayscale"
              }`}
            >
              <div className="text-3xl mb-2">{b.icon}</div>
              <h4 className="font-bold text-xs text-slate-900 dark:text-white mb-1">{b.name}</h4>
              <p className="text-[10px] text-slate-500 leading-tight">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Guruh Peshqadamlari (Leaderboard) */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-500" /> Guruh Bo'yicha Umumiy Leaderboard
          </h3>
          <span className="text-xs font-mono font-bold text-pink-600 dark:text-pink-400">FE-101 Guruhi</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="py-3 px-4 text-center">O'rin</th>
                <th className="py-3 px-4">Talaba</th>
                <th className="py-3 px-4">XP Ballar</th>
                <th className="py-3 px-4">Streak (Davomat)</th>
                <th className="py-3 px-4">Nishonlar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {leaderboard.map((item) => (
                <tr
                  key={item.rank}
                  className={`hover:bg-slate-50/60 dark:hover:bg-slate-800/40 ${
                    item.isMe ? "bg-pink-50/40 dark:bg-pink-950/20 font-bold" : ""
                  }`}
                >
                  <td className="py-3 px-4 text-center">
                    {item.rank === 1 ? (
                      <span className="w-6 h-6 rounded-full bg-yellow-400 text-yellow-950 font-black text-xs inline-flex items-center justify-center shadow-md">
                        1
                      </span>
                    ) : item.rank === 2 ? (
                      <span className="w-6 h-6 rounded-full bg-slate-300 text-slate-800 font-black text-xs inline-flex items-center justify-center">
                        2
                      </span>
                    ) : item.rank === 3 ? (
                      <span className="w-6 h-6 rounded-full bg-amber-600 text-white font-black text-xs inline-flex items-center justify-center">
                        3
                      </span>
                    ) : (
                      <span className="font-mono text-slate-400 font-bold">#{item.rank}</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <img src={item.avatar} alt="" className="w-7 h-7 rounded-full bg-slate-100" />
                      <span className="text-slate-900 dark:text-white">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono font-extrabold text-pink-600 dark:text-pink-400">
                    {item.xp} XP
                  </td>
                  <td className="py-3 px-4">
                    <span className="flex items-center gap-1 font-bold text-amber-500">
                      <Flame className="w-3.5 h-3.5" /> {item.streak} kun
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-500">
                    {item.badges} ta nishon
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
