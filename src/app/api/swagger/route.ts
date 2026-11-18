import { NextResponse } from "next/server";

export async function GET() {
  const swaggerSpec = {
    openapi: "3.0.0",
    info: {
      title: "EduCRM Pro API Specification",
      version: "1.0.0",
      description: "Zamonaviy o'quv markazlari uchun CRM/ERP tizimi REST API hujjatlari",
      contact: {
        name: "EduPro Tech Team",
        email: "dev@edupro.uz",
      },
    },
    servers: [
      {
        url: "http://localhost:3000/api",
        description: "Mahalliy ishlab chiqish serveri",
      },
    ],
    tags: [
      { name: "Auth", description: "Autentifikatsiya va sessiya boshqaruvi" },
      { name: "Students", description: "O'quvchilar, balans va profillar" },
      { name: "Teachers", description: "O'qituvchilar va oylik hisob-kitoblari" },
      { name: "Academic", description: "Kurslar, guruhlar, jadvallar va xonalar" },
      { name: "Attendance & LMS", description: "Davomat, baholar, uy vazifasi va testlar" },
      { name: "Finance", description: "To'lovlar, kvitansiyalar va xarajatlar" },
      { name: "CRM Leads", description: "Yangi talabalar va voronka bosqichlari" },
    ],
    paths: {
      "/auth/login": {
        post: {
          tags: ["Auth"],
          summary: "Tizimga kirish (Email va parol)",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    email: { type: "string", example: "admin@edupro.uz" },
                    password: { type: "string", example: "admin123" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Muvaffaqiyatli kirildi, JWT token va foydalanuvchi ma'lumoti" },
            401: { description: "Login yoki parol noto'g'ri" },
          },
        },
      },
      "/auth/me": {
        get: {
          tags: ["Auth"],
          summary: "Hozirgi tizimdagi foydalanuvchi ma'lumotlarini olish",
          responses: {
            200: { description: "Foydalanuvchi ma'lumotlari va roli" },
            401: { description: "Avtorizatsiyadan o'tilmagan" },
          },
        },
      },
      "/students": {
        get: {
          tags: ["Students"],
          summary: "Barcha o'quvchilar ro'yxati (qidiruv va status filtri bilan)",
          parameters: [
            { name: "search", in: "query", schema: { type: "string" } },
            { name: "status", in: "query", schema: { type: "string", enum: ["ALL", "ACTIVE", "FROZEN", "GRADUATED", "DROPPED"] } },
          ],
          responses: {
            200: { description: "O'quvchilar massivi" },
          },
        },
        post: {
          tags: ["Students"],
          summary: "Yangi o'quvchi qo'shish",
          responses: {
            201: { description: "Yangi o'quvchi yaratildi" },
          },
        },
      },
      "/teachers": {
        get: {
          tags: ["Teachers"],
          summary: "Barcha o'qituvchilar va ularning guruhlari",
          responses: { 200: { description: "O'qituvchilar ro'yxati" } },
        },
      },
      "/groups": {
        get: {
          tags: ["Academic"],
          summary: "Guruhlar ro'yxati, dars jadvallari va xonalar",
          responses: { 200: { description: "Guruhlar massivi" } },
        },
      },
      "/attendance": {
        post: {
          tags: ["Attendance & LMS"],
          summary: "Dars bo'yicha tezkor davomat olish",
          responses: { 200: { description: "Davomat saqlandi" } },
        },
      },
      "/finance/payments": {
        get: {
          tags: ["Finance"],
          summary: "Barcha to'lovlar tarixi va kvitansiyalar",
          responses: { 200: { description: "To'lovlar ro'yxati" } },
        },
        post: {
          tags: ["Finance"],
          summary: "Yangi to'lov qabul qilish va avtomatik kvitansiya generatsiya",
          responses: { 201: { description: "To'lov qabul qilindi, qarz kamaytirildi" } },
        },
      },
      "/leads": {
        get: {
          tags: ["CRM Leads"],
          summary: "CRM Lidlar voronkasi (Kanban)",
          responses: { 200: { description: "Lidlar ro'yxati" } },
        },
      },
    },
  };

  return NextResponse.json(swaggerSpec);
}
