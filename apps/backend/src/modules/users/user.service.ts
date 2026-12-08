import type { PublicUserDTO, UserDTO, UserStatsDTO } from '@battle-simulator/game-contracts';
import type { UpdateProfileInput } from '@battle-simulator/validation';
import { Errors } from '../../shared/errors/AppError.js';
import { toPublicUserDTO, toUserDTO } from './user.model.js';
import { userRepository } from './user.repository.js';

export class UserService {
  async getOwnProfile(userId: string): Promise<UserDTO> {
    const user = await userRepository.findById(userId);
    if (!user) throw Errors.notFound('User not found');
    return toUserDTO(user);
  }

  async updateOwnProfile(userId: string, input: UpdateProfileInput): Promise<UserDTO> {
    if (input.username) {
      const existing = await userRepository.findByUsername(input.username);
      if (existing && existing._id.toString() !== userId) {
        throw Errors.conflict('Username is already taken');
      }
    }

    const updated = await userRepository.updateProfile(userId, input);
    if (!updated) throw Errors.notFound('User not found');
    return toUserDTO(updated);
  }

  async getPublicProfile(userId: string): Promise<PublicUserDTO> {
    const user = await userRepository.findById(userId);
    if (!user) throw Errors.notFound('User not found');
    return toPublicUserDTO(user);
  }

  async getOwnStats(userId: string): Promise<UserStatsDTO> {
    const user = await userRepository.findById(userId);
    if (!user) throw Errors.notFound('User not found');
    return { ...user.stats };
  }
}

export const userService = new UserService();
