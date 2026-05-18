import { publicApi } from "@/src/lib/api/public-api";
import type { User } from "@/src/features/auth/domain/entities/user";
import type { AuthRepository } from "@/src/features/auth/domain/repositories/auth-repository";
import type {
  AuthSession,
  LoginCredentials,
} from "@/src/features/auth/domain/value-objects/auth-session";
import type { Role } from "@/src/features/auth/domain/value-objects/role";

type ApiUserDto = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  statusId: string;
};

type LoginResponseDto = {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    accessToken: string;
    user: ApiUserDto;
  };
};

const AUTH_ENDPOINTS = {
  login: "/v1/auth/login",
} as const;

function resolveRole(
  user: ApiUserDto,
): Role {
  if (
    user.email ===
    "admin@belux.com"
  ) {
    return "admin";
  }

  return "customer";
}

function mapUserDtoToUser(
  user: ApiUserDto,
): User {
  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    name: `${user.firstName} ${user.lastName}`.trim(),
    statusId: user.statusId,
    role: resolveRole(user),
  };
}

export function createHttpAuthRepository(): AuthRepository {
  return {
    async signIn(
      credentials: LoginCredentials,
    ): Promise<AuthSession> {
      const { data } =
        await publicApi.post<LoginResponseDto>(
          AUTH_ENDPOINTS.login,
          credentials,
        );

      return {
        accessToken:
          data.data.accessToken,
        user: mapUserDtoToUser(
          data.data.user,
        ),
      };
    },
  };
}
