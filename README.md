# EduCRM Pro — O'quv Markazi CRM/ERP Veb-Tizimi

Zamonaviy o'quv markazlari (IT, xorijiy tillar, aniq fanlar akademiyasi) uchun yaratilgan to'liq funksional, 3 ta alohida panelli (**Admin**, **O'qituvchi**, **O'quvchi**) CRM/ERP boshqaruv tizimi.

---

## 🚀 Asosiy Imkoniyatlar va Texnologiyalar

- **Frontend**: Next.js 14+ (App Router), React 18, TypeScript, Tailwind CSS, Lucide Icons.
- **Backend API**: REST API (Next.js Route Handlers), OpenAPI 3.0 (Swagger) interaktiv hujjati.
- **Ma'lumotlar Bazasi**: PostgreSQL & SQLite qo'llab-quvvatlovchi Prisma ORM (22 ta to'liq jadval, indekslar va munosabatlar).
- **Autentifikatsiya**: JWT (JSON Web Token), HttpOnly Cookie, Rolga asoslangan ruxsat (RBAC: Admin, Menejer, Kassir, O'qituvchi, O'quvchi, Ota-ona).
- **Mavzu va Ko'p tillilik**: Dark/Light rejim, O'zbek (lotin) asosiy, rus va ingliz tillari.
- **Eksport/Import**: Excel (`.xlsx`) eksport va yuklash, PDF kvitansiyalar hamda rasmiy bitiruv sertifikati.

---

## 🔑 Test Akkauntlar (Darhol Sinab Ko'rish Uchun)

Tizimga kirish sahifasida (`/login`) **"Bir bosishda tezkor kirish"** tugmalari mavjud bo'lib, parollarni qo'lda kiritmasdan ham darhol istalgan rolda kirishingiz mumkin:

| Rol | Ism va Familiya | Email (Login) | Parol | Ruxsati va Vazifasi |
|---|---|---|---|---|
| **SuperAdmin** | Rustam Karimov | `admin@edupro.uz` | `admin123` | Markaz direktori, to'liq ERP boshqaruvi |
| **Menejer** | Malika Umarova | `manager@edupro.uz` | `manager123` | CRM Lidlar, guruhlar va o'quvchilar |
| **Kassir** | Ziyoda Aliyeva | `cashier@edupro.uz` | `cashier123` | Moliya, to'lovlar, kvitansiyalar |
| **O'qituvchi (Mentor)** | Shohrux Fayzullayev | `shohrux@edupro.uz` | `teacher123` | Davomat, jurnal, uy vazifalari, shaxsiy oylik |
| **O'qituvchi (Mentor)** | Nodira Rashidova | `nodira@edupro.uz` | `teacher123` | Python guruhi mentori |
| **O'quvchi (A'lochi)** | Anvar Saidov | `student1@edupro.uz` | `student123` | Dars jadvali, vazifalar, testlar, reyting (1-o'rin) |
| **O'quvchi (Qarzdor)** | Dilnoza Rahimova | `student2@edupro.uz` | `student123` | Qarz haqida ogohlantirish, to'lov tarixi |

---

## 📂 3 Ta Alohida Panel Tuzilishi

### 1. ADMIN PANELI (`/admin`)
- **Dashboard**: Jami o'quvchilar (20 ta), oylik tushum, faol guruhlar, qarzdorlik summasi, bugungi darslar, oxirgi to'lovlar kvitansiyalari.
- **O'quvchilar**: To'liq CRUD (qo'shish, tahrirlash, o'chirish), qidiruv, status filtri (Faol, Muzlatilgan, Bitirgan), Excel eksport.
- **O'qituvchilar**: Mentorlar profili, biriktirilgan guruhlar soni, oylik hisob-kitob modeli (Fix yoki Foiz stavkasi).
- **Kurslar va Guruhlar**: Kurs narxi, davomiyligi, guruhlar sig'imi (progress bar), xonalar bandligi.
- **Jadval & Xonalar**: 101-Turing, 102-Hopper zallari bo'yicha to'qnashuvsiz dars kalendari.
- **Moliya**: To'lov qabul qilish (Click, Payme, Naqd, Karta), avtomatik kvitansiya generatsiyasi (INV-...), qarzdorlar ro'yxati, PDF kvitansiyani chop etish.
- **CRM Lidlar (Kanban)**: Sotuv voronkasi (Yangi → Bog'lanildi → Sinov Darsi → Yozildi → Rad etildi).
- **Davomat Nazorati**: Markaz bo'yicha umumiy davomat ko'rsatkichi (94%).
- **Sozlamalar va Audit Log**: Markaz rekvizitlari va xavfsizlik audit jurnali (kim nima qilgani).

### 2. O'QITUVCHI PANELI (`/teacher`)
- **Dashboard**: Bugungi darslar va xonalar, tekshirilmagan vazifalar soni, joriy oylik hisobi.
- **Guruhlarim**: Biriktirilgan guruhlar va har bir talabaning progressi.
- **Tezkor Davomat**: 1-bosishda "Hammasi keldi" yoki har biriga alohida (Keldi / Kelmadi / Kechikdi / Sababli) belgilash.
- **Baholar Jurnali**: Darsdagi javob, oraliq test va imtihon ballari, mentor izohlari.
- **Uy Vazifalari**: Yangi vazifa yaratish, muddat belgilash, talaba yuborgan GitHub yechimini ko'rish va baholash.
- **Materiallar**: Dars konspektlari, PDF qo'llanmalar va video darslar yuklash.
- **Testlar**: Test savollari banki va o'quvchilar natijalari.
- **Jadval**: Shaxsiy haftalik dars jadvali.
- **Oylik**: Faqat o'ziga tegishli hisoblangan maosh, bonuslar va o'tilgan darslar hisoblagichi.

### 3. O'QUVCHI & LMS PANELI (`/student`)
- **Dashboard**: Keyingi dars taymeri, to'lov balansi (qarz yo'q), faol uy vazifasi.
- **Dars Jadvali**: Haftalik darslar vaqti va xonasi.
- **Uy Vazifalari**: Vazifani o'qish, GitHub yechimini topshirish, mentor bahosi va fikrini ko'rish.
- **Baholar va Davomat**: 95.2% o'rtacha ball, 98% davomat tarixi.
- **Dars Materiallari**: Kurs PDF qo'llanmalarini yuklab olish.
- **Onlayn Testlar**: Haqiqiy jonli taymerli (20:00) onlayn test topshirish, avtomatik hisoblash va ballarni reytingga qo'shish.
- **To'lovlar**: Kvitansiyalar tarixi va PDF kvitansiyani yuklab olish.
- **Gamifikatsiya**: XP ballar (1450 XP), 14 kunlik uzluksiz streak, yutuq nishonlari (Badges), guruhda 1-o'rin.
- **Profil & Sertifikat**: Shaxsiy ma'lumotlar, parolni yangilash, rasmiy bitiruv sertifikatini ko'rish va yuklab olish.
- **Ota-ona Rejimi**: 1-bosishda farzandining davomati, baholari va to'lovlarini ko'rish imkoniyati.

---

## 💻 Loyihani Ishga Tushirish

### 1-Usul: Mahalliy Kompyuterda Ishga Tushirish

1. Papkaga kiring:
   ```bash
   cd C:\Users\abdia\.gemini\antigravity\scratch\edupro-crm
   ```

2. Kerakli paketlarni o'rnating:
   ```bash
   npm install
   ```

3. Prisma bazasini tayyorlang:
   ```bash
   npx prisma generate
   ```

4. Dasturni ishga tushiring:
   ```bash
   npm run dev
   ```

5. Brauzerda oching:
   - Asosiy portal: `http://localhost:3000`
   - Tizimga kirish: `http://localhost:3000/login`
   - API Swagger hujjati: `http://localhost:3000/docs`
   - Admin Panel: `http://localhost:3000/admin`
   - O'qituvchi Paneli: `http://localhost:3000/teacher`
   - O'quvchi Paneli: `http://localhost:3000/student`

---

### 2-Usul: Docker va PostgreSQL orqali Ishga Tushirish

```bash
docker-compose up -d --build
```
Bu buyruq PostgreSQL 16 ma'lumotlar bazasini va EduCRM Pro veb-ilovasini avtomatik ishga tushiradi.
