import type { AuthResponseDTO, UserDTO } from '@battle-simulator/game-contracts';
import type { LoginInput, RegisterInput } from '@battle-simulator/validation';
import { apiRequest } from './apiClient';

export const authService = {
  register(input: RegisterInput): Promise<AuthResponseDTO> {
    return apiRequest<AuthResponseDTO>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(input),
      skipAuthRefresh: true,
    });
  },

  login(input: LoginInput): Promise<AuthResponseDTO> {
    return apiRequest<AuthResponseDTO>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(input),
      skipAuthRefresh: true,
    });
  },

  refresh(): Promise<AuthResponseDTO> {
    return apiRequest<AuthResponseDTO>('/auth/refresh', {
      method: 'POST',
      skipAuthRefresh: true,
    });
  },

  logout(): Promise<{ loggedOut: boolean }> {
    return apiRequest<{ loggedOut: boolean }>('/auth/logout', {
      method: 'POST',
      skipAuthRefresh: true,
    });
  },

  me(): Promise<{ user: UserDTO }> {
    return apiRequest<{ user: UserDTO }>('/auth/me');
  },
};
