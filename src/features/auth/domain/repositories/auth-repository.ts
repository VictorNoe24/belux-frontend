import type {
  AuthSession,
  LoginCredentials,
} from "@/src/features/auth/domain/value-objects/auth-session";

export interface AuthRepository {
  signIn: (
    credentials: LoginCredentials,
  ) => Promise<AuthSession>;
}
