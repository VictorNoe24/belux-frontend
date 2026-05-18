export const ROLES = [
  "admin",
  "manager",
  "customer",
] as const;

export type Role =
  (typeof ROLES)[number];
