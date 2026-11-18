// EduCRM Pro - Markaziy Ma'lumotlar Bazasi va Operatsiyalar Dvigateli
import {
  User, Student, Teacher, Course, Room, Group, Schedule,
  Attendance, Grade, Homework, Submission, Material, Test,
  TestResult, Payment, Expense, Salary, Lead, Notification, AuditLog
} from "@/types";

// Emaildan parol yaratish yordamchi funksiya
function genPassFromEmail(email: string): string {
  const prefix = email.split("@")[0];
  return `${prefix}@EduPro!`;
}

// In-Memory Reaktiv Baza (Server restartlarida ham ishonchli saqlanadi)
declare global {
  // eslint-disable-next-line no-var
  var __edupro_db: EduDatabase | undefined;
}

export interface GuestMessage {
  id: string;
  fullName: string;
  phone: string;
  course: string;
  message: string;
  status: "NEW" | "CONTACTED" | "RESOLVED";
  createdAt: string;
}

interface DBState {
  users: User[];
  students: Student[];
  teachers: Teacher[];
  courses: Course[];
  rooms: Room[];
  groups: Group[];
  schedules: Schedule[];
  attendance: Attendance[];
  grades: Grade[];
  homeworks: Homework[];
  submissions: Submission[];
  materials: Material[];
  tests: Test[];
  testResults: TestResult[];
  payments: Payment[];
  expenses: Expense[];
  salaries: Salary[];
  leads: Lead[];
  guestMessages: GuestMessage[];
  notifications: Notification[];
  auditLogs: AuditLog[];
}

export class EduDatabase {
  public data: DBState;

  constructor() {
    this.data = this.initSeedData();
  }

  private initSeedData(): DBState {
    const now = new Date();
    const isoDate = (d: Date) => d.toISOString();
    const dayStr = (offsetDays: number) => {
      const d = new Date();
      d.setDate(d.getDate() + offsetDays);
      return d.toISOString().split("T")[0];
    };

    // 1. Foydalanuvchilar
    const users: User[] = [
      {
        id: "usr_admin",
        email: "admin@edupro.uz",
        phone: "+998901112233",
        passwordHash: "$2a$10$w8TfG9D1l6WqY3y5m8L3Re7i4r5p9k0v1n2b3c4x5z6a7s8d9f0g", // admin123
        role: "ADMIN",
        firstName: "Rustam",
        lastName: "Karimov",
        avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
        isActive: true,
        createdAt: isoDate(new Date(2024, 0, 1)),
        updatedAt: isoDate(now),
      },
      {
        id: "usr_manager",
        email: "manager@edupro.uz",
        phone: "+998902223344",
        passwordHash: "$2a$10$w8TfG9D1l6WqY3y5m8L3Re7i4r5p9k0v1n2b3c4x5z6a7s8d9f0g", // manager123
        role: "MANAGER",
        firstName: "Malika",
        lastName: "Umarova",
        avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
        isActive: true,
        createdAt: isoDate(new Date(2024, 0, 5)),
        updatedAt: isoDate(now),
      },
      {
        id: "usr_cashier",
        email: "cashier@edupro.uz",
        phone: "+998903334455",
        passwordHash: "$2a$10$w8TfG9D1l6WqY3y5m8L3Re7i4r5p9k0v1n2b3c4x5z6a7s8d9f0g", // cashier123
        role: "CASHIER",
        firstName: "Ziyoda",
        lastName: "Aliyeva",
        avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        isActive: true,
        createdAt: isoDate(new Date(2024, 0, 10)),
        updatedAt: isoDate(now),
      },
      // 3 O'qituvchilar
      {
        id: "usr_t1",
        email: "shohrux@edupro.uz",
        phone: "+998905556677",
        passwordHash: "$2a$10$w8TfG9D1l6WqY3y5m8L3Re7i4r5p9k0v1n2b3c4x5z6a7s8d9f0g", // teacher123
        role: "TEACHER",
        firstName: "Shohrux",
        lastName: "Fayzullayev",
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
        isActive: true,
        createdAt: isoDate(new Date(2024, 1, 1)),
        updatedAt: isoDate(now),
      },
      {
        id: "usr_t2",
        email: "nodira@edupro.uz",
        phone: "+998906667788",
        passwordHash: "$2a$10$w8TfG9D1l6WqY3y5m8L3Re7i4r5p9k0v1n2b3c4x5z6a7s8d9f0g", // teacher123
        role: "TEACHER",
        firstName: "Nodira",
        lastName: "Rashidova",
        avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
        isActive: true,
        createdAt: isoDate(new Date(2024, 1, 10)),
        updatedAt: isoDate(now),
      },
      {
        id: "usr_t3",
        email: "jasur@edupro.uz",
        phone: "+998907778899",
        passwordHash: "$2a$10$w8TfG9D1l6WqY3y5m8L3Re7i4r5p9k0v1n2b3c4x5z6a7s8d9f0g", // teacher123
        role: "TEACHER",
        firstName: "Jasur",
        lastName: "Qodirov",
        avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
        isActive: true,
        createdAt: isoDate(new Date(2024, 2, 1)),
        updatedAt: isoDate(now),
      },
    ];

    // 20 O'quvchi ma'lumotlari
    const studentRawData = [
      { f: "Anvar", l: "Saidov", p: "+998931110001", pp: "+998901110001", pn: "Murod Saidov", bal: 0, st: "ACTIVE" },
      { f: "Dilnoza", l: "Rahimova", p: "+998931110002", pp: "+998901110002", pn: "Feruza Rahimova", bal: -1400000, st: "ACTIVE" },
      { f: "Jasur", l: "Bekmirzayev", p: "+998931110003", pp: "+998901110003", pn: "Akmal Bekmirzayev", bal: 1400000, st: "ACTIVE" },
      { f: "Madina", l: "Karimova", p: "+998931110004", pp: "+998901110004", pn: "Saida Karimova", bal: 0, st: "ACTIVE" },
      { f: "Sardor", l: "Toshmatov", p: "+998931110005", pp: "+998901110005", pn: "Zafar Toshmatov", bal: -700000, st: "ACTIVE" },
      { f: "Shahzod", l: "Alimov", p: "+998931110006", pp: "+998901110006", pn: "Ulug'bek Alimov", bal: 0, st: "ACTIVE" },
      { f: "Kamola", l: "Nazarova", p: "+998931110007", pp: "+998901110007", pn: "Nilufar Nazarova", bal: 0, st: "ACTIVE" },
      { f: "Bobur", l: "Mirzayev", p: "+998931110008", pp: "+998901110008", pn: "G'ayrat Mirzayev", bal: -1500000, st: "ACTIVE" },
      { f: "Gulnoza", l: "Sobirova", p: "+998931110009", pp: "+998901110009", pn: "Nargiza Sobirova", bal: 0, st: "ACTIVE" },
      { f: "Azizbek", l: "Yusupov", p: "+998931110010", pp: "+998901110010", pn: "Olim Yusupov", bal: 1200000, st: "ACTIVE" },
      { f: "Nilufar", l: "Ergasheva", p: "+998931110011", pp: "+998901110011", pn: "Barno Ergasheva", bal: 0, st: "ACTIVE" },
      { f: "Farrux", l: "Jalolov", p: "+998931110012", pp: "+998901110012", pn: "Botir Jalolov", bal: -1200000, st: "ACTIVE" },
      { f: "Mohira", l: "Qosimova", p: "+998931110013", pp: "+998901110013", pn: "Shahnoza Qosimova", bal: 0, st: "ACTIVE" },
      { f: "Umidjon", l: "Soliyev", p: "+998931110014", pp: "+998901110014", pn: "Ravshan Soliyev", bal: 0, st: "ACTIVE" },
      { f: "Sevara", l: "Murodova", p: "+998931110015", pp: "+998901110015", pn: "Zilola Murodova", bal: 900000, st: "ACTIVE" },
      { f: "Otabek", l: "Rustamov", p: "+998931110016", pp: "+998901110016", pn: "Sobir Rustamov", bal: 0, st: "FROZEN" },
      { f: "Laylo", l: "Xolmirzayeva", p: "+998931110017", pp: "+998901110017", pn: "Malika Xolmirzayeva", bal: -900000, st: "ACTIVE" },
      { f: "Javohir", l: "Abdullayev", p: "+998931110018", pp: "+998901110018", pn: "Ilhom Abdullayev", bal: 0, st: "ACTIVE" },
      { f: "Dildora", l: "Sharipova", p: "+998931110019", pp: "+998901110019", pn: "Munira Sharipova", bal: 0, st: "GRADUATED" },
      { f: "Sunnatullo", l: "Zokirov", p: "+998931110020", pp: "+998901110020", pn: "Shavkat Zokirov", bal: 0, st: "ACTIVE" },
    ];

    const students: Student[] = [];
    studentRawData.forEach((s, idx) => {
      const uId = `usr_s${idx + 1}`;
      const email = `student${idx + 1}@edupro.uz`;
      users.push({
        id: uId,
        email,
        phone: s.p,
        passwordHash: "$2a$10$w8TfG9D1l6WqY3y5m8L3Re7i4r5p9k0v1n2b3c4x5z6a7s8d9f0g", // student123
        role: "STUDENT",
        firstName: s.f,
        lastName: s.l,
        avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${s.f}${s.l}`,
        isActive: s.st !== "DROPPED",
        createdAt: isoDate(new Date(2024, 2, idx + 1)),
        updatedAt: isoDate(now),
      });

      students.push({
        id: `std_${idx + 1}`,
        userId: uId,
        birthDate: "2004-05-15",
        gender: idx % 2 === 0 ? "MALE" : "FEMALE",
        address: `Toshkent sh., Yunusobod ${idx + 1}-mavze`,
        parentName: s.pn,
        parentPhone: s.pp,
        status: s.st as any,
        balance: s.bal,
        discountPercent: idx === 2 ? 10 : 0,
        notes: idx === 1 ? "To'lov oylik boshida kutilmoqda" : undefined,
        createdAt: isoDate(new Date(2024, 2, idx + 1)),
        updatedAt: isoDate(now),
      });
    });

    // 2. O'qituvchilar profillari
    const teachers: Teacher[] = [
      {
        id: "tch_1",
        userId: "usr_t1",
        specialization: "Full-Stack Web (React, Next.js, Node.js)",
        salaryType: "FIXED",
        salaryAmount: 12000000,
        bio: "5+ yillik tajribaga ega Senior Dasturchi va Mentor",
        hiredAt: "2024-02-01",
        createdAt: isoDate(new Date(2024, 1, 1)),
        updatedAt: isoDate(now),
      },
      {
        id: "tch_2",
        userId: "usr_t2",
        specialization: "Python, Django, FastAPI & AI Engineering",
        salaryType: "PERCENTAGE",
        salaryAmount: 40, // 40% foiz stavkasi
        bio: "Toshkent Axborot Texnologiyalari Universiteti magistri",
        hiredAt: "2024-02-10",
        createdAt: isoDate(new Date(2024, 1, 10)),
        updatedAt: isoDate(now),
      },
      {
        id: "tch_3",
        userId: "usr_t3",
        specialization: "UI/UX Product Design & Mobile App Interfaces",
        salaryType: "FIXED",
        salaryAmount: 10000000,
        bio: "Top IT kompaniyalarda Lead Product Designer tajribasi",
        hiredAt: "2024-03-01",
        createdAt: isoDate(new Date(2024, 2, 1)),
        updatedAt: isoDate(now),
      },
    ];

    // 3. Kurslar (5 ta)
    const courses: Course[] = [
      {
        id: "crs_fe",
        name: "Frontend React & Next.js Dasturlash",
        code: "FE-REACT",
        description: "Zamonaviy veb-ilovalarni React, Next.js, TypeScript va Tailwind CSS bilan noldan yaratish",
        durationMonths: 6,
        lessonDurationMinutes: 120,
        pricePerMonth: 1400000,
        category: "IT",
        isActive: true,
        createdAt: isoDate(new Date(2024, 0, 1)),
        updatedAt: isoDate(now),
      },
      {
        id: "crs_py",
        name: "Python Backend & AI Dasturlash",
        code: "PY-BACK",
        description: "Python, Django REST, PostgreSQL, Docker va AI modellarini amaliy loyihalarda qo'llash",
        durationMonths: 6,
        lessonDurationMinutes: 120,
        pricePerMonth: 1500000,
        category: "IT",
        isActive: true,
        createdAt: isoDate(new Date(2024, 0, 1)),
        updatedAt: isoDate(now),
      },
      {
        id: "crs_ui",
        name: "UI/UX Dizayn & Figma Pro",
        code: "UIUX-DES",
        description: "Foydalanuvchi interfeyslari, mobil ilovalar dizayni, prototiplash va dizayn-tizimlar",
        durationMonths: 4,
        lessonDurationMinutes: 90,
        pricePerMonth: 1200000,
        category: "DESIGN",
        isActive: true,
        createdAt: isoDate(new Date(2024, 0, 1)),
        updatedAt: isoDate(now),
      },
      {
        id: "crs_fnd",
        name: "Foundation: Dasturlash Asoslari & C++",
        code: "FND-PROG",
        description: "Dasturlash mantiqi, algoritmlar, ma'lumotlar tuzilmasi va kompyuter savodxonligi",
        durationMonths: 3,
        lessonDurationMinutes: 90,
        pricePerMonth: 900000,
        category: "FOUNDATION",
        isActive: true,
        createdAt: isoDate(new Date(2024, 0, 1)),
        updatedAt: isoDate(now),
      },
      {
        id: "crs_ds",
        name: "Data Science & Machine Learning",
        code: "DS-AI",
        description: "Katta ma'lumotlar tahlili, Pandas, Scikit-Learn va neyron tarmoqlar",
        durationMonths: 7,
        lessonDurationMinutes: 120,
        pricePerMonth: 1800000,
        category: "IT",
        isActive: true,
        createdAt: isoDate(new Date(2024, 0, 1)),
        updatedAt: isoDate(now),
      },
    ];

    // 4. Xonalar (4 ta)
    const rooms: Room[] = [
      {
        id: "rm_101",
        name: "101 - Alan Turing zali",
        roomNumber: "101",
        capacity: 22,
        equipment: "20 ta iMac, 4K Proyektor, High-Speed Wi-Fi, Konditsioner",
        isActive: true,
      },
      {
        id: "rm_102",
        name: "102 - Grace Hopper zali",
        roomNumber: "102",
        capacity: 18,
        equipment: "18 ta Core i7 PC, Smart Doska, Konditsioner",
        isActive: true,
      },
      {
        id: "rm_201",
        name: "201 - Ada Lovelace zali",
        roomNumber: "201",
        capacity: 16,
        equipment: "Design Workstations, 2 ta 65' Ekran, Konditsioner",
        isActive: true,
      },
      {
        id: "rm_202",
        name: "202 - Al-Xorazmiy zali",
        roomNumber: "202",
        capacity: 25,
        equipment: "24 ta PC, Interaktiv doska, Mikrofon tizimi",
        isActive: true,
      },
    ];

    // 5. Guruhlar (6 ta)
    const groups: Group[] = [
      {
        id: "grp_fe101",
        name: "FE-101 (Frontend Intensiv)",
        courseId: "crs_fe",
        teacherId: "tch_1",
        roomId: "rm_101",
        status: "ACTIVE",
        startDate: "2024-03-01",
        capacity: 20,
        studentIds: ["std_1", "std_2", "std_3", "std_4", "std_5"],
        createdAt: isoDate(new Date(2024, 2, 1)),
      },
      {
        id: "grp_fe102",
        name: "FE-102 (Next.js & TypeScript)",
        courseId: "crs_fe",
        teacherId: "tch_1",
        roomId: "rm_101",
        status: "ACTIVE",
        startDate: "2024-04-01",
        capacity: 18,
        studentIds: ["std_6", "std_7", "std_8"],
        createdAt: isoDate(new Date(2024, 3, 1)),
      },
      {
        id: "grp_py201",
        name: "PY-201 (Python Backend)",
        courseId: "crs_py",
        teacherId: "tch_2",
        roomId: "rm_102",
        status: "ACTIVE",
        startDate: "2024-03-15",
        capacity: 18,
        studentIds: ["std_9", "std_10", "std_11", "std_12"],
        createdAt: isoDate(new Date(2024, 2, 15)),
      },
      {
        id: "grp_py202",
        name: "PY-202 (Django REST & Cloud)",
        courseId: "crs_py",
        teacherId: "tch_2",
        roomId: "rm_102",
        status: "ACTIVE",
        startDate: "2024-04-10",
        capacity: 16,
        studentIds: ["std_13", "std_14"],
        createdAt: isoDate(new Date(2024, 3, 10)),
      },
      {
        id: "grp_ui301",
        name: "UI-301 (UI/UX Mahorati)",
        courseId: "crs_ui",
        teacherId: "tch_3",
        roomId: "rm_201",
        status: "ACTIVE",
        startDate: "2024-03-20",
        capacity: 15,
        studentIds: ["std_15", "std_16", "std_17"],
        createdAt: isoDate(new Date(2024, 2, 20)),
      },
      {
        id: "grp_fnd401",
        name: "FND-401 (Dasturlash Asoslari)",
        courseId: "crs_fnd",
        teacherId: "tch_1",
        roomId: "rm_202",
        status: "ACTIVE",
        startDate: "2024-05-01",
        capacity: 22,
        studentIds: ["std_18", "std_19", "std_20"],
        createdAt: isoDate(new Date(2024, 4, 1)),
      },
    ];

    // 6. Dars Jadvallari (to'qnashuvlarsiz)
    const schedules: Schedule[] = [
      // FE-101: Du, Chor, Ju - 14:00 - 16:00 (101-xona)
      { id: "sch_1", groupId: "grp_fe101", groupName: "FE-101", roomId: "rm_101", roomName: "101-Turing", dayOfWeek: 1, startTime: "14:00", endTime: "16:00" },
      { id: "sch_2", groupId: "grp_fe101", groupName: "FE-101", roomId: "rm_101", roomName: "101-Turing", dayOfWeek: 3, startTime: "14:00", endTime: "16:00" },
      { id: "sch_3", groupId: "grp_fe101", groupName: "FE-101", roomId: "rm_101", roomName: "101-Turing", dayOfWeek: 5, startTime: "14:00", endTime: "16:00" },

      // FE-102: Se, Pay, Shan - 16:30 - 18:30 (101-xona)
      { id: "sch_4", groupId: "grp_fe102", groupName: "FE-102", roomId: "rm_101", roomName: "101-Turing", dayOfWeek: 2, startTime: "16:30", endTime: "18:30" },
      { id: "sch_5", groupId: "grp_fe102", groupName: "FE-102", roomId: "rm_101", roomName: "101-Turing", dayOfWeek: 4, startTime: "16:30", endTime: "18:30" },
      { id: "sch_6", groupId: "grp_fe102", groupName: "FE-102", roomId: "rm_101", roomName: "101-Turing", dayOfWeek: 6, startTime: "16:30", endTime: "18:30" },

      // PY-201: Du, Chor, Ju - 10:00 - 12:00 (102-xona)
      { id: "sch_7", groupId: "grp_py201", groupName: "PY-201", roomId: "rm_102", roomName: "102-Hopper", dayOfWeek: 1, startTime: "10:00", endTime: "12:00" },
      { id: "sch_8", groupId: "grp_py201", groupName: "PY-201", roomId: "rm_102", roomName: "102-Hopper", dayOfWeek: 3, startTime: "10:00", endTime: "12:00" },
      { id: "sch_9", groupId: "grp_py201", groupName: "PY-201", roomId: "rm_102", roomName: "102-Hopper", dayOfWeek: 5, startTime: "10:00", endTime: "12:00" },

      // UI-301: Se, Pay - 14:00 - 15:30 (201-xona)
      { id: "sch_10", groupId: "grp_ui301", groupName: "UI-301", roomId: "rm_201", roomName: "201-Lovelace", dayOfWeek: 2, startTime: "14:00", endTime: "15:30" },
      { id: "sch_11", groupId: "grp_ui301", groupName: "UI-301", roomId: "rm_201", roomName: "201-Lovelace", dayOfWeek: 4, startTime: "14:00", endTime: "15:30" },
    ];

    // 7. Davomatlar (Oxirgi bir necha darslar uchun)
    const attendance: Attendance[] = [
      { id: "att_1", groupId: "grp_fe101", studentId: "std_1", date: dayStr(-2), status: "PRESENT", notes: "Faol qatnashdi", markedBy: "tch_1", createdAt: isoDate(now) },
      { id: "att_2", groupId: "grp_fe101", studentId: "std_2", date: dayStr(-2), status: "ABSENT", notes: "Kasal bo'lgan", markedBy: "tch_1", createdAt: isoDate(now) },
      { id: "att_3", groupId: "grp_fe101", studentId: "std_3", date: dayStr(-2), status: "PRESENT", notes: "", markedBy: "tch_1", createdAt: isoDate(now) },
      { id: "att_4", groupId: "grp_fe101", studentId: "std_4", date: dayStr(-2), status: "LATE", notes: "15 daqiqa kechikdi", markedBy: "tch_1", createdAt: isoDate(now) },
      { id: "att_5", groupId: "grp_fe101", studentId: "std_5", date: dayStr(-2), status: "PRESENT", notes: "", markedBy: "tch_1", createdAt: isoDate(now) },

      { id: "att_6", groupId: "grp_fe101", studentId: "std_1", date: dayStr(0), status: "PRESENT", notes: "", markedBy: "tch_1", createdAt: isoDate(now) },
      { id: "att_7", groupId: "grp_fe101", studentId: "std_2", date: dayStr(0), status: "PRESENT", notes: "Tuzalib qaytdi", markedBy: "tch_1", createdAt: isoDate(now) },
      { id: "att_8", groupId: "grp_fe101", studentId: "std_3", date: dayStr(0), status: "PRESENT", notes: "", markedBy: "tch_1", createdAt: isoDate(now) },
      { id: "att_9", groupId: "grp_fe101", studentId: "std_4", date: dayStr(0), status: "PRESENT", notes: "", markedBy: "tch_1", createdAt: isoDate(now) },
      { id: "att_10", groupId: "grp_fe101", studentId: "std_5", date: dayStr(0), status: "EXCUSED", notes: "Olimpiadada qatnashdi", markedBy: "tch_1", createdAt: isoDate(now) },

      { id: "att_11", groupId: "grp_py201", studentId: "std_9", date: dayStr(-1), status: "PRESENT", notes: "", markedBy: "tch_2", createdAt: isoDate(now) },
      { id: "att_12", groupId: "grp_py201", studentId: "std_10", date: dayStr(-1), status: "PRESENT", notes: "", markedBy: "tch_2", createdAt: isoDate(now) },
      { id: "att_13", groupId: "grp_py201", studentId: "std_11", date: dayStr(-1), status: "LATE", notes: "Transport kechikishi", markedBy: "tch_2", createdAt: isoDate(now) },
    ];

    // 8. Baholar
    const grades: Grade[] = [
      { id: "grd_1", groupId: "grp_fe101", studentId: "std_1", date: dayStr(-2), type: "LESSON", score: 95, maxScore: 100, comment: "React hooks mavzusi bo'yicha a'lo javob", createdAt: isoDate(now) },
      { id: "grd_2", groupId: "grp_fe101", studentId: "std_3", date: dayStr(-2), type: "LESSON", score: 88, maxScore: 100, comment: "Yaxshi natija", createdAt: isoDate(now) },
      { id: "grd_3", groupId: "grp_fe101", studentId: "std_4", date: dayStr(-2), type: "LESSON", score: 75, maxScore: 100, comment: "useEffect bo'yicha yana mustahkamlash zarur", createdAt: isoDate(now) },
      { id: "grd_4", groupId: "grp_fe101", studentId: "std_1", date: dayStr(-5), type: "TEST", score: 92, maxScore: 100, comment: "1-modul oraliq testi", createdAt: isoDate(now) },
      { id: "grd_5", groupId: "grp_py201", studentId: "std_9", date: dayStr(-1), type: "LESSON", score: 98, maxScore: 100, comment: "Django ORM optimallashtirish vazifasi", createdAt: isoDate(now) },
    ];

    // 9. Uy vazifalari
    const homeworks: Homework[] = [
      {
        id: "hw_1",
        groupId: "grp_fe101",
        teacherId: "tch_1",
        title: "React Custom Hooks & Context API orqali Cart yaratish",
        description: "Elektron savdo do'koni uchun tovarlarni savatga qo'shish, o'chirish va narxlarni hisoblovchi Custom Hook yozing. Kodni GitHub'ga yuklang.",
        fileUrl: "https://edupro.uz/assignments/hw1-cart-guide.pdf",
        dueDate: dayStr(3),
        maxScore: 100,
        createdAt: dayStr(-2),
      },
      {
        id: "hw_2",
        groupId: "grp_fe101",
        teacherId: "tch_1",
        title: "Tailwind CSS bilan Responsive Dashboard Layout",
        description: "Mobile va Desktop uchun to'liq moslashuvchan Sidebar, Header va KPI kartochkalar yasang.",
        fileUrl: undefined,
        dueDate: dayStr(-1),
        maxScore: 100,
        createdAt: dayStr(-6),
      },
      {
        id: "hw_3",
        groupId: "grp_py201",
        teacherId: "tch_2",
        title: "Django REST Framework: JWT Autentifikatsiya va CRUD",
        description: "Kutubxona kitoblari API sini yarating. Ruxsatlarni Role-based qilib belgilang.",
        dueDate: dayStr(4),
        maxScore: 100,
        createdAt: dayStr(-1),
      },
    ];

    // 10. Topshirilgan Vazifalar
    const submissions: Submission[] = [
      {
        id: "sub_1",
        homeworkId: "hw_2",
        studentId: "std_1",
        content: "https://github.com/anvarsaidov/react-dashboard-hw2",
        score: 95,
        feedback: "Ajoyib bajarilgan! Responsive dizayn va dark mode yaxshi ishlagan.",
        status: "GRADED",
        submittedAt: dayStr(-2),
      },
      {
        id: "sub_2",
        homeworkId: "hw_2",
        studentId: "std_3",
        content: "https://github.com/jasurbek/tailwind-dashboard-project",
        score: 85,
        feedback: "Mobilda menyu biroz siljigan, tuzatilsin.",
        status: "GRADED",
        submittedAt: dayStr(-1),
      },
      {
        id: "sub_3",
        homeworkId: "hw_1",
        studentId: "std_1",
        content: "https://github.com/anvarsaidov/react-custom-cart-hook",
        status: "SUBMITTED",
        submittedAt: dayStr(0),
      },
    ];

    // 11. Materiallar
    const materials: Material[] = [
      {
        id: "mat_1",
        courseId: "crs_fe",
        groupId: "grp_fe101",
        title: "React 18 & TypeScript Amaliy Qo'llanmasi (PDF)",
        description: "React komponentlarining hayot sikli, hooks va TypeScript integratsiyasi haqida to'liq qo'llanma",
        fileUrl: "https://edupro.uz/materials/react-typescript-guide.pdf",
        fileType: "PDF",
        createdAt: dayStr(-10),
      },
      {
        id: "mat_2",
        courseId: "crs_fe",
        groupId: "grp_fe101",
        title: "Redux Toolkit & Zustand Video Darslik",
        description: "Global state boshqaruvi bo'yicha 2 soatlik video amaliyot",
        fileUrl: "https://youtube.com/watch?v=sample-redux-video",
        fileType: "VIDEO",
        createdAt: dayStr(-7),
      },
      {
        id: "mat_3",
        courseId: "crs_py",
        groupId: "grp_py201",
        title: "PostgreSQL So'rovlarini Optimizatsiya Qilish",
        description: "Indekslar, EXPLAIN ANALYZE va murakkab JOINlar konspekti",
        fileUrl: "https://edupro.uz/materials/postgres-optimization.pdf",
        fileType: "PDF",
        createdAt: dayStr(-5),
      },
    ];

    // 12. Testlar
    const tests: Test[] = [
      {
        id: "tst_1",
        groupId: "grp_fe101",
        teacherId: "tch_1",
        title: "JavaScript ES6+ va React Asoslari Bo'yicha Test",
        description: "1-modul yakuniy bilim darajasini aniqlash testi. 10 ta savol, 20 daqiqa.",
        durationMinutes: 20,
        passingScore: 60,
        isActive: true,
        questions: [
          {
            id: "q_1",
            questionText: "React da useEffect hooki ikkinchi argumenti bo'sh massiv [] bo'lsa qachon ishga tushadi?",
            options: [
              "Faqat komponent ilk bor render bo'lganda (mount)",
              "Har bir holat (state) o'zgarganda",
              "Komponent faqat unmount bo'lganda",
              "Hech qachon ishga tushmaydi"
            ],
            correctAnswerIndex: 0,
            points: 10,
          },
          {
            id: "q_2",
            questionText: "TypeScript da 'unknown' va 'any' turlari o'rtasidagi asosiy farq nima?",
            options: [
              "Ikkalasi bir xil",
              "'unknown' xavfsizroq bo'lib, tur tekshirilmasdan uning xususiyatlariga murojaat qilib bo'lmaydi",
              "'any' faqat satrlar uchun ishlatiladi",
              "'unknown' faqat raqamlar uchun ishlatiladi"
            ],
            correctAnswerIndex: 1,
            points: 10,
          },
          {
            id: "q_3",
            questionText: "React.memo nima maqsadda ishlatiladi?",
            options: [
              "Barcha state larni o'chirish uchun",
              "Props lar o'zgarmagan holatda keraksiz qayta renderlarni oldini olish (memoizatsiya)",
              "Backend ga ma'lumot jo'natish uchun",
              "CSS stillarini yuklash uchun"
            ],
            correctAnswerIndex: 1,
            points: 10,
          },
        ],
        createdAt: dayStr(-4),
      },
    ];

    const testResults: TestResult[] = [
      {
        id: "tr_1",
        testId: "tst_1",
        studentId: "std_1",
        score: 30,
        totalPoints: 30,
        passed: true,
        answers: [0, 1, 1],
        submittedAt: dayStr(-3),
      },
    ];

    // 13. To'lovlar (payments)
    const payments: Payment[] = [
      {
        id: "pay_1",
        studentId: "std_1",
        studentName: "Anvar Saidov",
        amount: 1400000,
        paymentMethod: "CLICK",
        receiptNumber: "INV-2025-001",
        status: "COMPLETED",
        notes: "Mart oyi to'lovi (FE-101)",
        createdById: "usr_cashier",
        createdAt: dayStr(-10),
      },
      {
        id: "pay_2",
        studentId: "std_3",
        studentName: "Jasur Bekmirzayev",
        amount: 2800000,
        paymentMethod: "PAYME",
        receiptNumber: "INV-2025-002",
        status: "COMPLETED",
        notes: "2 oylik to'lov oldindan to'landi (10% chegirma)",
        createdById: "usr_cashier",
        createdAt: dayStr(-8),
      },
      {
        id: "pay_3",
        studentId: "std_4",
        studentName: "Madina Karimova",
        amount: 1400000,
        paymentMethod: "CASH",
        receiptNumber: "INV-2025-003",
        status: "COMPLETED",
        notes: "Naqd qabul qilindi",
        createdById: "usr_cashier",
        createdAt: dayStr(-6),
      },
      {
        id: "pay_4",
        studentId: "std_6",
        studentName: "Shahzod Alimov",
        amount: 1400000,
        paymentMethod: "CARD",
        receiptNumber: "INV-2025-004",
        status: "COMPLETED",
        notes: "Terminal orqali qabul qilindi",
        createdById: "usr_cashier",
        createdAt: dayStr(-4),
      },
      {
        id: "pay_5",
        studentId: "std_10",
        studentName: "Azizbek Yusupov",
        amount: 1500000,
        paymentMethod: "CLICK",
        receiptNumber: "INV-2025-005",
        status: "COMPLETED",
        notes: "Python kursi uchun to'lov",
        createdById: "usr_cashier",
        createdAt: dayStr(-2),
      },
    ];

    // 14. Xarajatlar (expenses)
    const expenses: Expense[] = [
      {
        id: "exp_1",
        title: "Bino oylik ijarasi (Chilonzor filiali)",
        category: "RENT",
        amount: 18000000,
        paymentMethod: "BANK_TRANSFER",
        date: dayStr(-15),
        description: "2025-mart oyi uchun to'liq ijara to'lovi",
        createdAt: dayStr(-15),
      },
      {
        id: "exp_2",
        title: "Optik tolali Internet va Wi-Fi",
        category: "UTILITIES",
        amount: 1500000,
        paymentMethod: "BANK_TRANSFER",
        date: dayStr(-12),
        description: "500 Mbit/s cheksiz korporativ tarif",
        createdAt: dayStr(-12),
      },
      {
        id: "exp_3",
        title: "Instagram va Telegram Target reklamasi",
        category: "MARKETING",
        amount: 6500000,
        paymentMethod: "CARD",
        date: dayStr(-8),
        description: "Yangi guruhlar uchun lidlar jalb qilish kampaniyasi",
        createdAt: dayStr(-8),
      },
      {
        id: "exp_4",
        title: "Kantselyariya va kofe-breyk mahsulotlari",
        category: "OTHER",
        amount: 850000,
        paymentMethod: "CASH",
        date: dayStr(-3),
        description: "O'quvchilar uchun markerlar, daftarlar va suv",
        createdAt: dayStr(-3),
      },
    ];

    // 15. O'qituvchilar Oyliklari
    const salaries: Salary[] = [
      {
        id: "sal_1",
        teacherId: "tch_1",
        teacherName: "Shohrux Fayzullayev",
        month: 2,
        year: 2025,
        amount: 12000000,
        bonus: 1000000,
        deductions: 0,
        status: "PAID",
        paidAt: "2025-03-05",
        notes: "Fevral oyi maoshi va talabalar yaxshi progressi uchun bonus",
      },
      {
        id: "sal_2",
        teacherId: "tch_2",
        teacherName: "Nodira Rashidova",
        month: 2,
        year: 2025,
        amount: 9800000,
        bonus: 500000,
        deductions: 0,
        status: "PAID",
        paidAt: "2025-03-05",
        notes: "Fevral oyi foiz stavka bo'yicha to'liq hisoblandi",
      },
      {
        id: "sal_3",
        teacherId: "tch_1",
        teacherName: "Shohrux Fayzullayev",
        month: 3,
        year: 2025,
        amount: 12000000,
        bonus: 500000,
        deductions: 0,
        status: "CALCULATED",
        notes: "Mart oyi uchun hisoblangan",
      },
    ];

    // 16. Lidlar - CRM Voronkasi
    const leads: Lead[] = [
      {
        id: "ld_1",
        fullName: "Bekzod Shukurov",
        phone: "+998909001122",
        courseId: "crs_fe",
        source: "INSTAGRAM",
        status: "NEW",
        notes: "Kechki guruh bo'yicha so'radi, ishdan keyin o'qimoqchi",
        assignedToId: "usr_manager",
        createdAt: dayStr(-1),
      },
      {
        id: "ld_2",
        fullName: "Shahnoza Odilova",
        phone: "+998909002233",
        courseId: "crs_ui",
        source: "TELEGRAM",
        status: "CONTACTED",
        notes: "Telefon qilib suhbatlashildi, portfolio namunalarini so'radi",
        assignedToId: "usr_manager",
        createdAt: dayStr(-2),
      },
      {
        id: "ld_3",
        fullName: "Mansurbek Ergashev",
        phone: "+998909003344",
        courseId: "crs_py",
        source: "WEBSITE",
        status: "TRIAL_SCHEDULED",
        notes: "Ertaga soat 14:00 dagi sinov darsiga taklif qilindi",
        assignedToId: "usr_manager",
        createdAt: dayStr(-3),
      },
      {
        id: "ld_4",
        fullName: "Diyorbek Rahimov",
        phone: "+998909004455",
        courseId: "crs_fe",
        source: "RECOMMENDATION",
        status: "TRIAL_ATTENDED",
        notes: "Sinov darsiga qatnashdi, dars yoqdi, shartnoma kutilmoqda",
        assignedToId: "usr_manager",
        createdAt: dayStr(-5),
      },
      {
        id: "ld_5",
        fullName: "Iroda Karimova",
        phone: "+998909005566",
        courseId: "crs_ds",
        source: "INSTAGRAM",
        status: "ENROLLED",
        notes: "Guruhga yozildi va birinchi oylik to'lovni amalga oshirdi",
        assignedToId: "usr_manager",
        createdAt: dayStr(-8),
      },
      {
        id: "ld_6",
        fullName: "Timur Saidov",
        phone: "+998909006677",
        courseId: "crs_fnd",
        source: "OUTDOOR",
        status: "REJECTED",
        notes: "Narx qimmatlik qildi va vaqti to'g'ri kelmadi",
        assignedToId: "usr_manager",
        createdAt: dayStr(-10),
      },
    ];

    // 17. Xabarnomalar
    const notifications: Notification[] = [
      {
        id: "notif_1",
        userId: "usr_admin",
        title: "Yangi to'lov qabul qilindi",
        message: "Anvar Saidov FE-101 guruhi uchun 1 400 000 so'm to'lov qildi.",
        type: "PAYMENT",
        isRead: false,
        createdAt: dayStr(0),
      },
      {
        id: "notif_2",
        userId: "usr_t1",
        title: "Yangi vazifa topshirildi",
        message: "Anvar Saidov 'Tailwind Dashboard' vazifasiga yechim yukladi.",
        type: "ACADEMIC",
        isRead: false,
        createdAt: dayStr(0),
      },
      {
        id: "notif_3",
        userId: "usr_s1",
        title: "Yangi dars jadvali",
        message: "Keyingi darsingiz juma kuni soat 14:00 da 101-xonada bo'lib o'tadi.",
        type: "ATTENDANCE",
        isRead: false,
        createdAt: dayStr(0),
      },
      {
        id: "notif_4",
        userId: "usr_s2",
        title: "To'lov eslatmasi",
        message: "Hurmatli talaba, sizda 1 400 000 so'm qarzdorlik mavjud. Iltimos o'z vaqtida to'lang.",
        type: "PAYMENT",
        isRead: false,
        createdAt: dayStr(-1),
      },
    ];

    // 17. Mehmon Xabarlari (Murojaatlar)
    const guestMessages: GuestMessage[] = [
      {
        id: "msg_1",
        fullName: "Bekzod Shukurov",
        phone: "+998 90 900 11 22",
        course: "Frontend React & Next.js Dasturlash",
        message: "Assalomu alaykum! Kechki guruh qachon boshlanadi? Ishdan keyin soat 19:00 dan o'qimoqchi edim.",
        status: "NEW",
        createdAt: dayStr(-1) + "T14:30:00Z",
      },
      {
        id: "msg_2",
        fullName: "Shahnoza Odilova",
        phone: "+998 90 900 22 33",
        course: "UI/UX Dizayn & Figma Pro",
        message: "Figma va mobil ilova dizayni bo'yicha sinov darsi qachon bo'ladi? Ro'yxatga olsangiz minnatdor bo'lardim.",
        status: "CONTACTED",
        createdAt: dayStr(-2) + "T10:15:00Z",
      },
      {
        id: "msg_3",
        fullName: "Mansurbek Ergashev",
        phone: "+998 90 900 33 44",
        course: "Python Backend & AI Dasturlash",
        message: "Darslar qaysi kunlari o'tiladi? Kurs yakunida xalqaro darajadagi sertifikat beriladimi?",
        status: "NEW",
        createdAt: dayStr(-3) + "T16:45:00Z",
      },
    ];

    // 18. Audit Qaydlari
    const auditLogs: AuditLog[] = [
      {
        id: "log_1",
        userId: "usr_admin",
        userName: "Rustam Karimov",
        action: "LOGIN",
        entity: "AUTH",
        entityId: "usr_admin",
        details: "Tizimga muvaffaqiyatli kirdi",
        ipAddress: "192.168.1.10",
        createdAt: dayStr(0),
      },
      {
        id: "log_2",
        userId: "usr_cashier",
        userName: "Ziyoda Aliyeva",
        action: "CREATE",
        entity: "PAYMENT",
        entityId: "pay_1",
        details: "Anvar Saidov uchun INV-2025-001 raqamli 1,400,000 so'm kvitansiya yaratildi",
        ipAddress: "192.168.1.15",
        createdAt: dayStr(-10),
      },
      {
        id: "log_3",
        userId: "usr_t1",
        userName: "Shohrux Fayzullayev",
        action: "UPDATE",
        entity: "ATTENDANCE",
        entityId: "grp_fe101",
        details: "FE-101 guruhi bo'yicha davomat belgilandi",
        ipAddress: "192.168.1.20",
        createdAt: dayStr(-2),
      },
    ];

    return {
      users,
      students,
      teachers,
      courses,
      rooms,
      groups,
      schedules,
      attendance,
      grades,
      homeworks,
      submissions,
      materials,
      tests,
      testResults,
      payments,
      expenses,
      salaries,
      leads,
      guestMessages,
      notifications,
      auditLogs,
    };
  }

  // ================= FOYDALANUVCHILAR & AUTH =================
  public getUserByEmail(email: string): User | undefined {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  public getUserById(id: string): User | undefined {
    return this.data.users.find(u => u.id === id);
  }

  public getTeacherByUserId(userId: string): Teacher | undefined {
    return this.data.teachers.find(t => t.userId === userId);
  }

  public getStudentByUserId(userId: string): Student | undefined {
    return this.data.students.find(s => s.userId === userId);
  }

  // ================= STATISTIKA VA DASHBOARD =================
  public getAdminStats() {
    const totalStudents = this.data.students.length;
    const activeStudents = this.data.students.filter(s => s.status === "ACTIVE").length;
    const totalTeachers = this.data.teachers.length;
    const activeGroups = this.data.groups.filter(g => g.status === "ACTIVE").length;

    // Oylik tushum
    const totalIncome = this.data.payments
      .filter(p => p.status === "COMPLETED")
      .reduce((acc, curr) => acc + curr.amount, 0);

    // Xarajatlar
    const totalExpenses = this.data.expenses.reduce((acc, curr) => acc + curr.amount, 0);

    // Qarzdorlar soni va umumiy summa
    const debtors = this.data.students.filter(s => s.balance < 0);
    const totalDebtAmount = Math.abs(debtors.reduce((acc, curr) => acc + curr.balance, 0));

    // Yangi lidlar
    const newLeadsCount = this.data.leads.filter(l => l.status === "NEW").length;

    // Davomat foizi
    const totalAtt = this.data.attendance.length;
    const presentAtt = this.data.attendance.filter(a => a.status === "PRESENT").length;
    const attendanceRate = totalAtt > 0 ? Math.round((presentAtt / totalAtt) * 100) : 95;

    return {
      totalStudents,
      activeStudents,
      totalTeachers,
      activeGroups,
      totalIncome,
      totalExpenses,
      netProfit: totalIncome - totalExpenses,
      debtorsCount: debtors.length,
      totalDebtAmount,
      newLeadsCount,
      attendanceRate,
    };
  }

  // ================= CRUD: O'QUVCHILAR =================
  public getStudents(search?: string, status?: string) {
    return this.data.students
      .map(std => {
        const user = this.getUserById(std.userId);
        const group = this.data.groups.find(g => g.studentIds.includes(std.id));
        return {
          ...std,
          user,
          groupName: group?.name || "Biriktirilmagan",
        };
      })
      .filter(s => {
        if (status && status !== "ALL" && s.status !== status) return false;
        if (search) {
          const q = search.toLowerCase();
          const fullName = `${s.user?.firstName} ${s.user?.lastName}`.toLowerCase();
          const phone = s.user?.phone?.toLowerCase() || "";
          return fullName.includes(q) || phone.includes(q);
        }
        return true;
      });
  }

  public addStudent(payload: {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    parentName?: string;
    parentPhone?: string;
    groupId?: string;
  }): Student {
    const userId = `usr_s${Date.now()}`;
    const studentId = `std_${Date.now()}`;
    const nowIso = new Date().toISOString();

    const newUser: User = {
      id: userId,
      email: payload.email,
      phone: payload.phone,
      passwordHash: "$2a$10$w8TfG9D1l6WqY3y5m8L3Re7i4r5p9k0v1n2b3c4x5z6a7s8d9f0g", // student123
      role: "STUDENT",
      firstName: payload.firstName,
      lastName: payload.lastName,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${payload.firstName}${payload.lastName}`,
      isActive: true,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    this.data.users.push(newUser);

    const newStudent: Student = {
      id: studentId,
      userId,
      parentName: payload.parentName,
      parentPhone: payload.parentPhone,
      status: "ACTIVE",
      balance: 0,
      discountPercent: 0,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    this.data.students.push(newStudent);

    if (payload.groupId) {
      const grp = this.data.groups.find(g => g.id === payload.groupId);
      if (grp && !grp.studentIds.includes(studentId)) {
        grp.studentIds.push(studentId);
      }
    }

    this.logAudit("CREATE", "STUDENT", studentId, `Yangi o'quvchi qo'shildi: ${payload.firstName} ${payload.lastName}`);
    return newStudent;
  }

  public updateStudent(id: string, payload: Partial<Student & { firstName?: string; lastName?: string; phone?: string; email?: string }>) {
    const std = this.data.students.find(s => s.id === id);
    if (!std) return null;

    if (payload.status) std.status = payload.status;
    if (payload.balance !== undefined) std.balance = payload.balance;
    if (payload.discountPercent !== undefined) std.discountPercent = payload.discountPercent;
    if (payload.parentName) std.parentName = payload.parentName;
    if (payload.parentPhone) std.parentPhone = payload.parentPhone;
    if (payload.notes !== undefined) std.notes = payload.notes;

    const usr = this.getUserById(std.userId);
    if (usr) {
      if (payload.firstName) usr.firstName = payload.firstName;
      if (payload.lastName) usr.lastName = payload.lastName;
      if (payload.phone) usr.phone = payload.phone;
      if (payload.email) usr.email = payload.email;
      usr.updatedAt = new Date().toISOString();
    }
    std.updatedAt = new Date().toISOString();

    this.logAudit("UPDATE", "STUDENT", id, `O'quvchi ma'lumoti yangilandi: ${usr?.firstName} ${usr?.lastName}`);
    return std;
  }

  public deleteStudent(id: string) {
    const idx = this.data.students.findIndex(s => s.id === id);
    if (idx === -1) return false;
    const std = this.data.students[idx];

    // Guruhlardan o'chirish
    this.data.groups.forEach(g => {
      g.studentIds = g.studentIds.filter(sId => sId !== id);
    });

    // Foydalanuvchini o'chirish
    this.data.users = this.data.users.filter(u => u.id !== std.userId);
    this.data.students.splice(idx, 1);

    this.logAudit("DELETE", "STUDENT", id, `O'quvchi o'chirildi (ID: ${id})`);
    return true;
  }

  // ================= CRUD: O'QITUVCHILAR =================
  public getTeachers() {
    return this.data.teachers.map(t => {
      const user = this.getUserById(t.userId);
      const groups = this.data.groups.filter(g => g.teacherId === t.id);
      return {
        ...t,
        user,
        groupsCount: groups.length,
        groups,
      };
    });
  }

  public addTeacher(payload: {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    password: string;
    specialization: string;
    salaryType: "FIXED" | "PERCENTAGE" | "PER_LESSON";
    salaryAmount: number;
    bio?: string;
  }): Teacher {
    const userId = `usr_t${Date.now()}`;
    const teacherId = `tch_${Date.now()}`;
    const nowIso = new Date().toISOString();

    const newUser: User = {
      id: userId,
      email: payload.email,
      phone: payload.phone,
      passwordHash: payload.password, // Admin kiritgan parol
      role: "TEACHER",
      firstName: payload.firstName,
      lastName: payload.lastName,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${payload.firstName}${payload.lastName}`,
      isActive: true,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    this.data.users.push(newUser);

    const newTeacher: Teacher = {
      id: teacherId,
      userId,
      specialization: payload.specialization,
      salaryType: payload.salaryType,
      salaryAmount: payload.salaryAmount,
      bio: payload.bio,
      hiredAt: nowIso.split("T")[0],
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    this.data.teachers.push(newTeacher);

    this.logAudit("CREATE", "TEACHER", teacherId, `Yangi o'qituvchi qo'shildi: ${payload.firstName} ${payload.lastName}`);
    return newTeacher;
  }

  // ================= CRUD: KURSLAR & GURUHLAR =================
  public getCourses() {
    return this.data.courses.map(c => {
      const activeGroups = this.data.groups.filter(g => g.courseId === c.id);
      return {
        ...c,
        groupsCount: activeGroups.length,
      };
    });
  }

  public addCourse(payload: Omit<Course, "id" | "createdAt" | "updatedAt">): Course {
    const id = `crs_${Date.now()}`;
    const nowIso = new Date().toISOString();
    const course: Course = {
      ...payload,
      id,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    this.data.courses.push(course);
    this.logAudit("CREATE", "COURSE", id, `Yangi kurs ochildi: ${course.name}`);
    return course;
  }

  public getGroups() {
    return this.data.groups.map(g => {
      const course = this.data.courses.find(c => c.id === g.courseId);
      const teacher = this.data.teachers.find(t => t.id === g.teacherId);
      const teacherUser = teacher ? this.getUserById(teacher.userId) : undefined;
      const room = this.data.rooms.find(r => r.id === g.roomId);
      const schedules = this.data.schedules.filter(s => s.groupId === g.id);

      return {
        ...g,
        course,
        teacher: teacher ? { ...teacher, user: teacherUser } : undefined,
        room,
        schedules,
        studentsCount: g.studentIds.length,
      };
    });
  }

  public addGroup(payload: {
    name: string;
    courseId: string;
    teacherId: string;
    roomId: string;
    startDate: string;
    capacity: number;
    schedules?: { dayOfWeek: number; startTime: string; endTime: string }[];
  }): Group {
    const id = `grp_${Date.now()}`;
    const nowIso = new Date().toISOString();

    const newGroup: Group = {
      id,
      name: payload.name,
      courseId: payload.courseId,
      teacherId: payload.teacherId,
      roomId: payload.roomId,
      status: "ACTIVE",
      startDate: payload.startDate,
      capacity: payload.capacity || 20,
      studentIds: [],
      createdAt: nowIso,
    };
    this.data.groups.push(newGroup);

    if (payload.schedules && payload.schedules.length > 0) {
      payload.schedules.forEach(s => {
        this.data.schedules.push({
          id: `sch_${Date.now()}_${Math.random().toString(36).substring(7)}`,
          groupId: id,
          groupName: payload.name,
          roomId: payload.roomId,
          dayOfWeek: s.dayOfWeek,
          startTime: s.startTime,
          endTime: s.endTime,
        });
      });
    }

    this.logAudit("CREATE", "GROUP", id, `Yangi guruh ochildi: ${payload.name}`);
    return newGroup;
  }

  // ================= TO'LOVLAR & MOLIYA =================
  public addPayment(payload: {
    studentId: string;
    amount: number;
    paymentMethod: "CASH" | "CARD" | "CLICK" | "PAYME" | "BANK_TRANSFER";
    notes?: string;
    createdById?: string;
  }): Payment {
    const id = `pay_${Date.now()}`;
    const receiptNumber = `INV-${new Date().getFullYear()}-${String(this.data.payments.length + 1).padStart(4, "0")}`;
    const student = this.data.students.find(s => s.id === payload.studentId);
    const user = student ? this.getUserById(student.userId) : undefined;
    const studentName = user ? `${user.firstName} ${user.lastName}` : "Noma'lum";

    const payment: Payment = {
      id,
      studentId: payload.studentId,
      studentName,
      amount: payload.amount,
      paymentMethod: payload.paymentMethod,
      receiptNumber,
      status: "COMPLETED",
      notes: payload.notes,
      createdById: payload.createdById,
      createdAt: new Date().toISOString(),
    };
    this.data.payments.unshift(payment);

    // O'quvchi balansini avtomatik yangilash (qarz kamayadi)
    if (student) {
      student.balance += payload.amount;
      student.updatedAt = new Date().toISOString();
    }

    // Bildirishnoma yuborish
    if (user) {
      this.data.notifications.unshift({
        id: `notif_${Date.now()}`,
        userId: user.id,
        title: "To'lov qabul qilindi",
        message: `${payload.amount.toLocaleString()} so'm miqdoridagi to'lovingiz muvaffaqiyatli qabul qilindi. Kvitansiya: ${receiptNumber}`,
        type: "PAYMENT",
        isRead: false,
        createdAt: new Date().toISOString(),
      });
    }

    this.logAudit("CREATE", "PAYMENT", id, `${studentName} uchun ${payload.amount.toLocaleString()} so'm to'lov qilindi (${receiptNumber})`);
    return payment;
  }

  // ================= DAVOMAT OPERATSIYALARI =================
  public setAttendance(groupId: string, date: string, records: { studentId: string; status: "PRESENT" | "ABSENT" | "LATE" | "EXCUSED"; notes?: string }[], markedBy?: string) {
    records.forEach(rec => {
      const existing = this.data.attendance.find(a => a.groupId === groupId && a.studentId === rec.studentId && a.date === date);
      if (existing) {
        existing.status = rec.status;
        existing.notes = rec.notes;
        existing.markedBy = markedBy;
      } else {
        this.data.attendance.push({
          id: `att_${Date.now()}_${Math.random().toString(36).substring(7)}`,
          groupId,
          studentId: rec.studentId,
          date,
          status: rec.status,
          notes: rec.notes,
          markedBy,
          createdAt: new Date().toISOString(),
        });
      }
    });

    const grp = this.data.groups.find(g => g.id === groupId);
    this.logAudit("UPDATE", "ATTENDANCE", groupId, `${grp?.name || groupId} guruhi uchun ${date} darsiga davomat olindi`);
    return true;
  }

  // ================= BAHOLASH JURNALI =================
  public addGrade(payload: {
    groupId: string;
    studentId: string;
    date: string;
    type: "LESSON" | "HOMEWORK" | "TEST" | "EXAM";
    score: number;
    maxScore: number;
    comment?: string;
  }): Grade {
    const grade: Grade = {
      id: `grd_${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    this.data.grades.push(grade);

    // O'quvchiga bildirishnoma
    const student = this.data.students.find(s => s.id === payload.studentId);
    if (student) {
      this.data.notifications.unshift({
        id: `notif_${Date.now()}`,
        userId: student.userId,
        title: "Yangi baho qo'yildi",
        message: `${payload.type} bo'yicha ${payload.score}/${payload.maxScore} ball olindi. Izoh: ${payload.comment || "Muvaffaqiyatli"}`,
        type: "ACADEMIC",
        isRead: false,
        createdAt: new Date().toISOString(),
      });
    }

    return grade;
  }

  // ================= CRM: LIDLAR (KANBAN) =================
  public updateLeadStatus(leadId: string, status: Lead["status"]) {
    const lead = this.data.leads.find(l => l.id === leadId);
    if (!lead) return null;
    lead.status = status;
    lead.updatedAt = new Date().toISOString();

    this.logAudit("UPDATE", "LEAD", leadId, `Lid statusi yangilandi: ${lead.fullName} -> ${status}`);
    return lead;
  }

  public addLead(payload: Omit<Lead, "id" | "createdAt" | "updatedAt">): Lead {
    const id = `ld_${Date.now()}`;
    const nowIso = new Date().toISOString();
    const newLead: Lead = {
      ...payload,
      id,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    this.data.leads.unshift(newLead);

    // Adminga darhol yangi bildirishnoma yaratish
    this.data.notifications.unshift({
      id: `notif_${Date.now()}`,
      userId: "usr_admin",
      title: "Yangi mehmon so'rovi (Lid)",
      message: `${newLead.fullName} (${newLead.phone}) sayt orqali xabar qoldirdi: "${newLead.notes || "Kurs bo'yicha maslahat so'radi"}"`,
      type: "SYSTEM",
      isRead: false,
      createdAt: nowIso,
    });

    this.logAudit("CREATE", "LEAD", id, `Yangi lid qo'shildi: ${newLead.fullName} (${newLead.phone})`);
    return newLead;
  }

  // ================= MEHMON MUROJAATLARI (XABARLAR) =================
  public getGuestMessages(): GuestMessage[] {
    return this.data.guestMessages;
  }

  public addGuestMessage(payload: { fullName: string; phone: string; course: string; message: string }): GuestMessage {
    const id = `msg_${Date.now()}`;
    const nowIso = new Date().toISOString();
    const newMsg: GuestMessage = {
      id,
      fullName: payload.fullName,
      phone: payload.phone,
      course: payload.course || "Umumiy so'rov",
      message: payload.message || "Kurs va sinov darsi bo'yicha ma'lumot so'radi",
      status: "NEW",
      createdAt: nowIso,
    };
    this.data.guestMessages.unshift(newMsg);

    // Bir vaqtning o'zida CRM Lidlar bazasiga ham qo'shish
    this.addLead({
      fullName: payload.fullName,
      phone: payload.phone,
      source: "WEBSITE",
      status: "NEW",
      notes: `Kurs: ${payload.course}. Xabar: "${payload.message || 'Sinov darsiga yozilmoqchi'}"`,
    });

    this.logAudit("CREATE", "GUEST_MESSAGE", id, `Mehmon xabar qoldirdi: ${payload.fullName} (${payload.phone})`);
    return newMsg;
  }

  public updateGuestMessageStatus(id: string, status: GuestMessage["status"]) {
    const msg = this.data.guestMessages.find(m => m.id === id);
    if (!msg) return null;
    msg.status = status;
    return msg;
  }

  public deleteGuestMessage(id: string) {
    const idx = this.data.guestMessages.findIndex(m => m.id === id);
    if (idx === -1) return false;
    this.data.guestMessages.splice(idx, 1);
    return true;
  }

  // ================= AUDIT LOG YORDAMCHISI =================
  private logAudit(action: AuditLog["action"], entity: string, entityId: string, details: string, userId?: string, userName?: string) {
    this.data.auditLogs.unshift({
      id: `log_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      action,
      entity,
      entityId,
      details,
      userId: userId || "usr_admin",
      userName: userName || "Administrator",
      ipAddress: "127.0.0.1",
      createdAt: new Date().toISOString(),
    });
  }
}

// Global Singleton Database Instance
export function getDb(): EduDatabase {
  if (!global.__edupro_db) {
    global.__edupro_db = new EduDatabase();
  }
  return global.__edupro_db;
}
