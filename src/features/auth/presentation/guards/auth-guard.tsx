"use client";

import {
  useEffect,
  useMemo,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { hasAnyRole } from "@/src/features/auth/domain/services/authorization-service";
import type { Role } from "@/src/features/auth/domain/value-objects/role";
import { useAuth } from "@/src/features/auth/presentation/use-auth";

type AuthGuardProps = Readonly<{
  children: React.ReactNode;
  allowedRoles?: readonly Role[];
  redirectTo?: string;
  unauthorizedTo?: string;
}>;

export function AuthGuard({
  children,
  allowedRoles,
  redirectTo = "/login",
  unauthorizedTo = "/dashboard",
}: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const {
    isAuthenticated,
    isLoading,
    user,
  } = useAuth();

  const isAuthorized = useMemo(() => {
    if (!allowedRoles?.length) {
      return true;
    }

    return hasAnyRole(
      user,
      allowedRoles,
    );
  }, [allowedRoles, user]);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (!isAuthenticated) {
      router.replace(
        `${redirectTo}?next=${encodeURIComponent(pathname)}`,
      );
      return;
    }

    if (!isAuthorized) {
      router.replace(unauthorizedTo);
    }
  }, [
    isAuthenticated,
    isAuthorized,
    isLoading,
    pathname,
    redirectTo,
    router,
    unauthorizedTo,
  ]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-950 px-6 text-stone-200">
        <p className="text-sm tracking-[0.18em] uppercase">
          Validando sesion...
        </p>
      </div>
    );
  }

  if (!isAuthenticated || !isAuthorized) {
    return null;
  }

  return children;
}
