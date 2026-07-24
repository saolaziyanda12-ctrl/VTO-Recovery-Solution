import {
  Bell,
  CalendarDays,
  FileText,
  Home,
  LayoutGrid,
  LogOut,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavigationItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

export const ownerNavigation: NavigationItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: Home },
  { title: "Accounts", href: "/accounts", icon: LayoutGrid },
  { title: "Clients", href: "/clients", icon: Users },
  { title: "Employees", href: "/employees", icon: Users },
  { title: "Follow-ups", href: "/follow-ups", icon: CalendarDays },
  { title: "Reports", href: "/reports", icon: FileText },
  { title: "Notifications", href: "/notifications", icon: Bell },
];

export const sidebarFooter: NavigationItem[] = [
  { title: "Profile", href: "/profile", icon: Settings },
  { title: "Logout", href: "/auth/login", icon: LogOut },
];
