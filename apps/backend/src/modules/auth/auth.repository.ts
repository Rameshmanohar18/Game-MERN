import mongoose from 'mongoose';
import { RefreshTokenModel, type RefreshTokenDocument } from './refreshToken.model.js';

export class AuthRepository {
  async saveRefreshToken(data: {
    userId: string;
    tokenHash: string;
    expiresAt: Date;
  }): Promise<RefreshTokenDocument> {
    return RefreshTokenModel.create({
      userId: new mongoose.Types.ObjectId(data.userId),
      tokenHash: data.tokenHash,
      expiresAt: data.expiresAt,
    });
  }

  async findByTokenHash(tokenHash: string): Promise<RefreshTokenDocument | null> {
    return RefreshTokenModel.findOne({ tokenHash }).exec();
  }

  async revokeToken(tokenHash: string, replacedByHash?: string): Promise<void> {
    await RefreshTokenModel.updateOne(
      { tokenHash },
      { $set: { revokedAt: new Date(), ...(replacedByHash ? { replacedByHash } : {}) } },
    ).exec();
  }

  async revokeAllForUser(userId: string): Promise<void> {
    await RefreshTokenModel.updateMany(
      { userId: new mongoose.Types.ObjectId(userId), revokedAt: { $exists: false } },
      { $set: { revokedAt: new Date() } },
    ).exec();
  }
}

export const authRepository = new AuthRepository();
