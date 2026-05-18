import type { User } from "@/src/features/auth/domain/entities/user";
import type { Role } from "@/src/features/auth/domain/value-objects/role";

export function hasRole(
  user: User | null,
  role: Role,
) {
  return user?.role === role;
}

export function hasAnyRole(
  user: User | null,
  roles: readonly Role[],
) {
  if (!user) {
    return false;
  }

  return roles.includes(user.role);
}
