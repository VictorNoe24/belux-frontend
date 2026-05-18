import { AuthGuard } from "@/src/features/auth/presentation/guards/auth-guard";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthGuard allowedRoles={["admin"]}>
      {children}
    </AuthGuard>
  );
}
