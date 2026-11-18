// EduCRM Pro - Rolga Asoslangan Ruxsat Nazorati (RBAC)
import { UserRole } from "@/types";

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  ADMIN: [
    "view:admin_dashboard",
    "manage:students",
    "manage:teachers",
    "manage:courses",
    "manage:groups",
    "manage:rooms",
    "manage:schedules",
    "manage:finance",
    "manage:leads",
    "manage:attendance",
    "manage:users",
    "manage:settings",
    "view:audit_logs",
  ],
  MANAGER: [
    "view:admin_dashboard",
    "manage:students",
    "view:teachers",
    "manage:courses",
    "manage:groups",
    "manage:rooms",
    "manage:schedules",
    "manage:leads",
    "manage:attendance",
  ],
  CASHIER: [
    "view:admin_dashboard",
    "manage:finance",
    "view:students",
  ],
  TEACHER: [
    "view:teacher_dashboard",
    "manage:my_attendance",
    "manage:my_grades",
    "manage:my_homeworks",
    "manage:my_materials",
    "manage:my_tests",
    "view:my_salary",
    "view:my_schedule",
  ],
  STUDENT: [
    "view:student_dashboard",
    "view:my_schedule",
    "submit:my_homeworks",
    "view:my_grades",
    "view:my_attendance",
    "view:my_materials",
    "take:my_tests",
    "view:my_finance",
  ],
  PARENT: [
    "view:parent_dashboard",
    "view:child_grades",
    "view:child_attendance",
    "view:child_finance",
  ],
};

export function hasPermission(role: UserRole, permission: string): boolean {
  if (role === "ADMIN") return true;
  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes(permission);
}

export function getDefaultDashboard(role: UserRole): string {
  switch (role) {
    case "ADMIN":
    case "MANAGER":
    case "CASHIER":
      return "/admin";
    case "TEACHER":
      return "/teacher";
    case "STUDENT":
    case "PARENT":
      return "/student";
    default:
      return "/login";
  }
}
