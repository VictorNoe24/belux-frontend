import type { AuthSessionRepository } from "@/src/features/auth/domain/repositories/auth-session-repository";
import type { AuthSession } from "@/src/features/auth/domain/value-objects/auth-session";

const AUTH_SESSION_KEY =
  "authSession";

function canUseStorage() {
  return typeof window !== "undefined";
}

export function createBrowserAuthSessionRepository(): AuthSessionRepository {
  return {
    get() {
      if (!canUseStorage()) {
        return null;
      }

      const rawSession =
        window.localStorage.getItem(
          AUTH_SESSION_KEY,
        );

      if (!rawSession) {
        return null;
      }

      try {
        return JSON.parse(
          rawSession,
        ) as AuthSession;
      } catch {
        window.localStorage.removeItem(
          AUTH_SESSION_KEY,
        );
        return null;
      }
    },
    save(session) {
      if (!canUseStorage()) {
        return;
      }

      window.localStorage.setItem(
        AUTH_SESSION_KEY,
        JSON.stringify(session),
      );
    },
    clear() {
      if (!canUseStorage()) {
        return;
      }

      window.localStorage.removeItem(
        AUTH_SESSION_KEY,
      );
    },
  };
}
