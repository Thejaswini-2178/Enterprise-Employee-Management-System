import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  CalendarDays,
  Wallet,
  TrendingUp,
  UserPlus,
  FileText,
  Settings,
} from "lucide-react";

export const sidebarMenu = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Employees",
    path: "/employees",
    icon: Users,
  },
  {
    title: "Departments",
    path: "/departments",
    icon: Building2,
  },
  {
    title: "Attendance",
    path: "/attendance",
    icon: CalendarCheck,
  },
  {
    title: "Leave",
    path: "/leave",
    icon: CalendarDays,
  },
  {
    title: "Payroll",
    path: "/payroll",
    icon: Wallet,
  },
  {
    title: "Performance",
    path: "/performance",
    icon: TrendingUp,
  },
  {
    title: "Recruitment",
    path: "/recruitment",
    icon: UserPlus,
  },
  {
    title: "Reports",
    path: "/reports",
    icon: FileText,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: Settings,
  },
];