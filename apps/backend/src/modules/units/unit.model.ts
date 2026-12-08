import mongoose, { Schema, type Document } from 'mongoose';
import type { UnitAbilityDTO, UnitCategory, UnitDTO, UnitStatsDTO } from '@battle-simulator/game-contracts';

export interface UnitDocument extends Document {
  _id: mongoose.Types.ObjectId;
  type: string;
  name: string;
  category: UnitCategory;
  stats: UnitStatsDTO;
  abilities: UnitAbilityDTO[];
  asset: {
    spriteUrl: string;
    animationUrl?: string;
  };
  enabled: boolean;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

const unitSchema = new Schema<UnitDocument>(
  {
    type: { type: String, required: true, unique: true, trim: true, lowercase: true },
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['army', 'animals', 'mythical', 'terrain'],
      required: true,
      index: true,
    },
    stats: {
      health: { type: Number, required: true },
      damage: { type: Number, required: true },
      attackRange: { type: Number, required: true },
      attackSpeed: { type: Number, required: true },
      movementSpeed: { type: Number, required: true },
      armor: { type: Number, required: true },
    },
    abilities: [
      {
        name: { type: String, required: true },
        cooldown: { type: Number, required: true },
        damage: { type: Number },
        range: { type: Number },
        _id: false,
      },
    ],
    asset: {
      spriteUrl: { type: String, required: true },
      animationUrl: { type: String },
    },
    enabled: { type: Boolean, default: true },
    version: { type: Number, default: 1 },
  },
  { timestamps: true },
);

export const UnitModel = mongoose.model<UnitDocument>('Unit', unitSchema);

export function toUnitDTO(doc: UnitDocument): UnitDTO {
  return {
    id: doc._id.toString(),
    type: doc.type,
    name: doc.name,
    category: doc.category,
    stats: { ...doc.stats },
    abilities: doc.abilities.map((a) => ({ ...a })),
    asset: { ...doc.asset },
    enabled: doc.enabled,
    version: doc.version,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}
