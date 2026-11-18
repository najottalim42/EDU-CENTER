// EduCRM Pro - Asosiy TypeScript Turlari va Modellari

export type UserRole = "ADMIN" | "MANAGER" | "CASHIER" | "TEACHER" | "STUDENT" | "PARENT";

export interface User {
  id: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type StudentStatus = "ACTIVE" | "FROZEN" | "GRADUATED" | "DROPPED";

export interface Student {
  id: string;
  userId: string;
  user?: User;
  birthDate?: string;
  gender?: "MALE" | "FEMALE";
  address?: string;
  parentName?: string;
  parentPhone?: string;
  status: StudentStatus;
  balance: number; // Musbat bo'lsa oldindan to'langan, manfiy bo'lsa qarzdorlik
  discountPercent: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type SalaryType = "FIXED" | "PERCENTAGE" | "PER_LESSON";

export interface Teacher {
  id: string;
  userId: string;
  user?: User;
  specialization: string;
  salaryType: SalaryType;
  salaryAmount: number;
  bio?: string;
  hiredAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  description: string;
  durationMonths: number;
  lessonDurationMinutes: number;
  pricePerMonth: number;
  category: "IT" | "LANGUAGES" | "DESIGN" | "FOUNDATION";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Room {
  id: string;
  name: string;
  roomNumber: string;
  capacity: number;
  equipment: string;
  isActive: boolean;
}

export type GroupStatus = "PLANNED" | "ACTIVE" | "COMPLETED" | "CANCELLED";

export interface Group {
  id: string;
  name: string;
  courseId: string;
  course?: Course;
  teacherId: string;
  teacher?: Teacher;
  roomId?: string;
  room?: Room;
  status: GroupStatus;
  startDate: string;
  endDate?: string;
  capacity: number;
  studentIds: string[]; // Bog'langan student id lari
  createdAt: string;
}

export interface Schedule {
  id: string;
  groupId: string;
  groupName?: string;
  roomId: string;
  roomName?: string;
  dayOfWeek: number; // 1: Dushanba .. 6: Shanba
  startTime: string; // "14:00"
  endTime: string;   // "16:00"
}

export type AttendanceStatus = "PRESENT" | "ABSENT" | "LATE" | "EXCUSED";

export interface Attendance {
  id: string;
  groupId: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  notes?: string;
  markedBy?: string;
  createdAt: string;
}

export interface Grade {
  id: string;
  groupId: string;
  studentId: string;
  date: string;
  type: "LESSON" | "HOMEWORK" | "TEST" | "EXAM";
  score: number;
  maxScore: number;
  comment?: string;
  createdAt: string;
}

export interface Homework {
  id: string;
  groupId: string;
  teacherId: string;
  title: string;
  description: string;
  fileUrl?: string;
  dueDate: string;
  maxScore: number;
  createdAt: string;
}

export interface Submission {
  id: string;
  homeworkId: string;
  studentId: string;
  content?: string;
  fileUrl?: string;
  score?: number;
  feedback?: string;
  status: "SUBMITTED" | "GRADED" | "LATE";
  submittedAt: string;
}

export interface Material {
  id: string;
  courseId: string;
  groupId?: string;
  title: string;
  description?: string;
  fileUrl: string;
  fileType: "PDF" | "VIDEO" | "LINK" | "ARCHIVE";
  createdAt: string;
}

export interface TestQuestion {
  id: string;
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  points: number;
}

export interface Test {
  id: string;
  groupId: string;
  teacherId: string;
  title: string;
  description?: string;
  durationMinutes: number;
  passingScore: number;
  isActive: boolean;
  questions: TestQuestion[];
  createdAt: string;
}

export interface TestResult {
  id: string;
  testId: string;
  studentId: string;
  score: number;
  totalPoints: number;
  passed: boolean;
  answers: number[];
  submittedAt: string;
}

export type PaymentMethod = "CASH" | "CARD" | "CLICK" | "PAYME" | "BANK_TRANSFER";

export interface Payment {
  id: string;
  studentId: string;
  studentName?: string;
  amount: number;
  paymentMethod: PaymentMethod;
  receiptNumber: string;
  status: "COMPLETED" | "REFUNDED";
  notes?: string;
  createdById?: string;
  createdAt: string;
}

export interface Expense {
  id: string;
  title: string;
  category: "RENT" | "UTILITIES" | "SALARY" | "MARKETING" | "EQUIPMENT" | "OTHER";
  amount: number;
  paymentMethod: string;
  date: string;
  description?: string;
  createdAt: string;
}

export interface Salary {
  id: string;
  teacherId: string;
  teacherName?: string;
  month: number;
  year: number;
  amount: number;
  bonus: number;
  deductions: number;
  status: "CALCULATED" | "PAID";
  paidAt?: string;
  notes?: string;
}

export type LeadStatus = "NEW" | "CONTACTED" | "TRIAL_SCHEDULED" | "TRIAL_ATTENDED" | "ENROLLED" | "REJECTED";

export interface Lead {
  id: string;
  fullName: string;
  phone: string;
  courseId?: string;
  source: "INSTAGRAM" | "TELEGRAM" | "RECOMMENDATION" | "WEBSITE" | "OUTDOOR";
  status: LeadStatus;
  notes?: string;
  assignedToId?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "PAYMENT" | "ACADEMIC" | "SYSTEM" | "ATTENDANCE";
  isRead: boolean;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId?: string;
  userName?: string;
  action: "CREATE" | "UPDATE" | "DELETE" | "LOGIN" | "LOGOUT";
  entity: string;
  entityId?: string;
  details?: string;
  ipAddress?: string;
  createdAt: string;
}
