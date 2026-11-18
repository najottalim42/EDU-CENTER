import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduCRM Pro — Zamonaviy O'quv Markazi CRM/ERP Tizimi",
  description: "IT va Xorijiy Tillar Markazlari uchun Admin, O'qituvchi va O'quvchi panellari bilan to'liq avtomatlashtirilgan boshqaruv tizimi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="light">
      <body className="antialiased min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
