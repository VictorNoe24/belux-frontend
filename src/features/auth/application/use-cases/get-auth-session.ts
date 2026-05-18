import type { AuthSessionRepository } from "@/src/features/auth/domain/repositories/auth-session-repository";

type Dependencies = {
  authSessionRepository: AuthSessionRepository;
};

export function createGetAuthSession({
  authSessionRepository,
}: Dependencies) {
  return function getAuthSession() {
    return authSessionRepository.get();
  };
}
