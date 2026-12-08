import type { PublicUserDTO, UserDTO, UserStatsDTO } from '@battle-simulator/game-contracts';
import type { UpdateProfileInput } from '@battle-simulator/validation';
import { apiRequest } from './apiClient';

export const userService = {
  getMe(): Promise<{ user: UserDTO }> {
    return apiRequest<{ user: UserDTO }>('/users/me');
  },

  updateMe(input: UpdateProfileInput): Promise<{ user: UserDTO }> {
    return apiRequest<{ user: UserDTO }>('/users/me', {
      method: 'PATCH',
      body: JSON.stringify(input),
    });
  },

  getMyStats(): Promise<{ stats: UserStatsDTO }> {
    return apiRequest<{ stats: UserStatsDTO }>('/users/me/stats');
  },

  getPublicProfile(id: string): Promise<{ user: PublicUserDTO }> {
    return apiRequest<{ user: PublicUserDTO }>(`/users/${id}`);
  },
};
