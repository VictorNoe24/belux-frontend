"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/features/auth/presentation/use-auth";

type PublicOnlyGuardProps = Readonly<{
  children: React.ReactNode;
  redirectTo?: string;
}>;

export function PublicOnlyGuard({
  children,
  redirectTo = "/dashboard",
}: PublicOnlyGuardProps) {
  const router = useRouter();
  const {
    isAuthenticated,
    isLoading,
  } = useAuth();

  useEffect(() => {
    if (
      !isLoading &&
      isAuthenticated
    ) {
      router.replace(redirectTo);
    }
  }, [
    isAuthenticated,
    isLoading,
    redirectTo,
    router,
  ]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-950 px-6 text-stone-200">
        <p className="text-sm tracking-[0.18em] uppercase">
          Preparando acceso...
        </p>
      </div>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  return children;
}
