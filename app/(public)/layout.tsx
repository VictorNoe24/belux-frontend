import { PublicOnlyGuard } from "@/src/features/auth/presentation/guards/public-only-guard";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <PublicOnlyGuard>
      {children}
    </PublicOnlyGuard>
  );
}
