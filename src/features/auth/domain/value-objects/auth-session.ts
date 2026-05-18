import type { User } from "@/src/features/auth/domain/entities/user";

export type LoginCredentials = {
  email: string;
  password: string;
};

export type AuthSession = {
  accessToken: string;
  user: User;
};
