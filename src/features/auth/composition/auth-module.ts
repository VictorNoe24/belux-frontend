import { createGetAuthSession } from "@/src/features/auth/application/use-cases/get-auth-session";
import { createSignIn } from "@/src/features/auth/application/use-cases/sign-in";
import { createSignOut } from "@/src/features/auth/application/use-cases/sign-out";
import { createHttpAuthRepository } from "@/src/features/auth/infrastructure/repositories/http-auth-repository";
import { createBrowserAuthSessionRepository } from "@/src/features/auth/infrastructure/storage/browser-auth-session-repository";
import { configurePrivateApi } from "@/src/lib/api/private-api";

const authSessionRepository =
  createBrowserAuthSessionRepository();
const authRepository =
  createHttpAuthRepository();

configurePrivateApi({
  getAccessToken: () =>
    authSessionRepository.get()
      ?.accessToken ?? null,
  onUnauthorized: () =>
    authSessionRepository.clear(),
});

export const authModule = {
  getAuthSession:
    createGetAuthSession({
      authSessionRepository,
    }),
  signIn: createSignIn({
      authRepository,
      authSessionRepository,
  }),
  signOut: createSignOut({
    authSessionRepository,
  }),
};
