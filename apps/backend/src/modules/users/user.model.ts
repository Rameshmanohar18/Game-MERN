import mongoose, { Schema, type Document } from 'mongoose';
import type { PublicUserDTO, UserDTO, UserRole, UserStatus } from '@battle-simulator/game-contracts';

export interface UserDocument extends Document {
  _id: mongoose.Types.ObjectId;
  username: string;
  email: string;
  passwordHash: string;
  avatar?: string;
  role: UserRole;
  status: UserStatus;
  stats: {
    gamesPlayed: number;
    wins: number;
    losses: number;
    rating: number;
  };
  preferences: {
    soundEnabled: boolean;
    musicEnabled: boolean;
    preferredTeam: 'red' | 'blue';
  };
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    avatar: { type: String },
    role: { type: String, enum: ['player', 'admin'], default: 'player' },
    status: { type: String, enum: ['active', 'suspended'], default: 'active' },
    stats: {
      gamesPlayed: { type: Number, default: 0 },
      wins: { type: Number, default: 0 },
      losses: { type: Number, default: 0 },
      rating: { type: Number, default: 1000 },
    },
    preferences: {
      soundEnabled: { type: Boolean, default: true },
      musicEnabled: { type: Boolean, default: true },
      preferredTeam: { type: String, enum: ['red', 'blue'], default: 'red' },
    },
  },
  { timestamps: true },
);

userSchema.index({ 'stats.rating': -1 });

export const UserModel = mongoose.model<UserDocument>('User', userSchema);

export function toUserDTO(doc: UserDocument): UserDTO {
  return {
    id: doc._id.toString(),
    username: doc.username,
    email: doc.email,
    avatar: doc.avatar,
    role: doc.role,
    status: doc.status,
    stats: { ...doc.stats },
    preferences: { ...doc.preferences },
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}

export function toPublicUserDTO(doc: UserDocument): PublicUserDTO {
  return {
    id: doc._id.toString(),
    username: doc.username,
    avatar: doc.avatar,
    stats: { ...doc.stats },
    createdAt: doc.createdAt.toISOString(),
  };
}
