import type { UserRole, UserStatus } from './game.js';

export interface ApiMeta {
  requestId: string;
  page?: number;
  limit?: number;
  total?: number;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  meta: ApiMeta;
}

export interface ApiErrorDetail {
  field?: string;
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: ApiErrorDetail[];
  };
  meta?: ApiMeta;
}

export interface UserStatsDTO {
  gamesPlayed: number;
  wins: number;
  losses: number;
  rating: number;
}

export interface UserPreferencesDTO {
  soundEnabled: boolean;
  musicEnabled: boolean;
  preferredTeam: 'red' | 'blue';
}

export interface UserDTO {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  role: UserRole;
  status: UserStatus;
  stats: UserStatsDTO;
  preferences: UserPreferencesDTO;
  createdAt: string;
  updatedAt: string;
}

export interface PublicUserDTO {
  id: string;
  username: string;
  avatar?: string;
  stats: UserStatsDTO;
  createdAt: string;
}

export interface AuthResponseDTO {
  user: UserDTO;
  accessToken: string;
}
