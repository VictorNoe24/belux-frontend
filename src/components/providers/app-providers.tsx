"use client";

import { AuthProvider } from "@/src/features/auth/presentation/auth-context";

export function AppProviders({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );
}
