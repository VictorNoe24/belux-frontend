import type { AuthSessionRepository } from "@/src/features/auth/domain/repositories/auth-session-repository";

type Dependencies = {
  authSessionRepository: AuthSessionRepository;
};

export function createSignOut({
  authSessionRepository,
}: Dependencies) {
  return function signOut() {
    authSessionRepository.clear();
  };
}
