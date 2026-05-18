import type { Role } from "@/src/features/auth/domain/value-objects/role";

type RoleBadgeProps = {
  role: Role;
};

const roleStyles: Record<
  Role,
  string
> = {
  admin:
    "border-rose-400/30 bg-rose-400/10 text-rose-200",
  manager:
    "border-sky-400/30 bg-sky-400/10 text-sky-200",
  customer:
    "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
};

export function RoleBadge({
  role,
}: RoleBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium tracking-[0.18em] uppercase ${roleStyles[role]}`}
    >
      {role}
    </span>
  );
}
