import type { EmployeeRole } from "./employees";

export interface User {
  id: string;

  authId: string;

  employeeId: string;

  email: string;

  role: EmployeeRole;

  firstName: string;

  lastName: string;

  avatarUrl?: string;

  lastLogin?: string;

  createdAt: string;

  updatedAt: string;
}