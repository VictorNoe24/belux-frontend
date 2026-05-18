"use client";

import {
  createContext,
  useEffect,
  useState,
} from "react";
import { authModule } from "@/src/features/auth/composition/auth-module";
import { hasAnyRole } from "@/src/features/auth/domain/services/authorization-service";
import type { User } from "@/src/features/auth/domain/entities/user";
import type { LoginCredentials } from "@/src/features/auth/domain/value-objects/auth-session";
import type { Role } from "@/src/features/auth/domain/value-objects/role";

export type AuthContextValue = {
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  signIn: (
    credentials: LoginCredentials,
  ) => Promise<User>;
  signOut: () => void;
  setUser: (
    user: User | null,
  ) => void;
  hasRole: (
    role: Role,
  ) => boolean;
  hasAnyRole: (
    roles: readonly Role[],
  ) => boolean;
};

export const AuthContext =
  createContext<AuthContextValue | null>(
    null,
  );

export function AuthProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [accessToken, setAccessToken] =
    useState<string | null>(null);
  const [user, setUser] =
    useState<User | null>(null);
  const [isLoading, setIsLoading] =
    useState(true);

  useEffect(() => {
    const bootstrap = () => {
      const session =
        authModule.getAuthSession();

      setAccessToken(session?.accessToken ?? null);
      setUser(session?.user ?? null);
      setIsLoading(false);
    };

    bootstrap();
  }, []);

  const signIn = async (
    credentials: LoginCredentials,
  ) => {
    const session =
      await authModule.signIn(
        credentials,
      );

    setAccessToken(
      session.accessToken,
    );
    setUser(session.user);

    return session.user;
  };

  const signOut = () => {
    authModule.signOut();
    setAccessToken(null);
    setUser(null);
  };

  const checkHasRole = (
    role: Role,
  ) => user?.role === role;

  const checkHasAnyRole = (
    roles: readonly Role[],
  ) =>
    hasAnyRole(
      user,
      roles,
    );

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        isAuthenticated:
          Boolean(accessToken) &&
          Boolean(user),
        isLoading,
        user,
        signIn,
        signOut,
        setUser,
        hasRole: checkHasRole,
        hasAnyRole: checkHasAnyRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
