import mongoose, { Schema, type Document } from 'mongoose';
import type { MapDTO, MapVisibility, TerrainTileDTO } from '@battle-simulator/game-contracts';

export interface MapDocument extends Document {
  _id: mongoose.Types.ObjectId;
  ownerId: mongoose.Types.ObjectId;
  name: string;
  dimensions: {
    width: number;
    height: number;
  };
  terrain: TerrainTileDTO[];
  visibility: MapVisibility;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

const mapSchema = new Schema<MapDocument>(
  {
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    dimensions: {
      width: { type: Number, required: true },
      height: { type: Number, required: true },
    },
    terrain: [
      {
        type: {
          type: String,
          enum: ['grass', 'water', 'stone', 'wall', 'forest', 'bridge'],
          required: true,
        },
        x: { type: Number, required: true },
        y: { type: Number, required: true },
        width: { type: Number, required: true },
        height: { type: Number, required: true },
        blocksMovement: { type: Boolean, required: true },
        _id: false,
      },
    ],
    visibility: { type: String, enum: ['private', 'public'], default: 'private' },
    version: { type: Number, default: 1 },
  },
  { timestamps: true },
);

mapSchema.index({ ownerId: 1, visibility: 1 });

export const MapModel = mongoose.model<MapDocument>('Map', mapSchema);

export function toMapDTO(doc: MapDocument): MapDTO {
  return {
    id: doc._id.toString(),
    ownerId: doc.ownerId.toString(),
    name: doc.name,
    dimensions: { ...doc.dimensions },
    terrain: doc.terrain.map((t) => ({ ...t })),
    visibility: doc.visibility,
    version: doc.version,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}
