import type { AuthRepository } from "@/src/features/auth/domain/repositories/auth-repository";
import type { AuthSessionRepository } from "@/src/features/auth/domain/repositories/auth-session-repository";
import type {
  AuthSession,
  LoginCredentials,
} from "@/src/features/auth/domain/value-objects/auth-session";

type Dependencies = {
  authRepository: AuthRepository;
  authSessionRepository: AuthSessionRepository;
};

export function createSignIn({
  authRepository,
  authSessionRepository,
}: Dependencies) {
  return async function signIn(
    credentials: LoginCredentials,
  ): Promise<AuthSession> {
    const session =
      await authRepository.signIn(
        credentials,
      );

    authSessionRepository.save(
      session,
    );

    return session;
  };
}
