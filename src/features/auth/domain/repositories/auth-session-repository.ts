import type { AuthSession } from "@/src/features/auth/domain/value-objects/auth-session";

export interface AuthSessionRepository {
  get: () => AuthSession | null;
  save: (
    session: AuthSession,
  ) => void;
  clear: () => void;
}
