import type { Role } from "@/src/features/auth/domain/value-objects/role";

export type User = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  name?: string | null;
  statusId: string;
  role: Role;
};
