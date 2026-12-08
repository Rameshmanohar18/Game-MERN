import type { UpdateProfileInput } from '@battle-simulator/validation';
import { UserModel, type UserDocument } from './user.model.js';

export class UserRepository {
  async findById(id: string): Promise<UserDocument | null> {
    return UserModel.findById(id).exec();
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return UserModel.findOne({ email: email.toLowerCase() }).exec();
  }

  async findByUsername(username: string): Promise<UserDocument | null> {
    return UserModel.findOne({ username }).exec();
  }

  async create(data: {
    username: string;
    email: string;
    passwordHash: string;
    role?: 'player' | 'admin';
  }): Promise<UserDocument> {
    return UserModel.create(data);
  }

  async updateProfile(id: string, input: UpdateProfileInput): Promise<UserDocument | null> {
    const update: Record<string, unknown> = {};
    if (input.username !== undefined) update.username = input.username;
    if (input.avatar !== undefined) update.avatar = input.avatar;
    if (input.preferences?.soundEnabled !== undefined) {
      update['preferences.soundEnabled'] = input.preferences.soundEnabled;
    }
    if (input.preferences?.musicEnabled !== undefined) {
      update['preferences.musicEnabled'] = input.preferences.musicEnabled;
    }
    if (input.preferences?.preferredTeam !== undefined) {
      update['preferences.preferredTeam'] = input.preferences.preferredTeam;
    }

    return UserModel.findByIdAndUpdate(id, { $set: update }, { new: true, runValidators: true }).exec();
  }
}

export const userRepository = new UserRepository();
