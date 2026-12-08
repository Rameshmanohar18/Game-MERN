import type { CreateMapInput, UpdateMapInput } from '@battle-simulator/validation';
import mongoose from 'mongoose';
import { MapModel, type MapDocument } from './map.model.js';

export class MapRepository {
  async findAccessible(userId?: string): Promise<MapDocument[]> {
    const filter = userId
      ? { $or: [{ visibility: 'public' }, { ownerId: new mongoose.Types.ObjectId(userId) }] }
      : { visibility: 'public' };
    return MapModel.find(filter).sort({ updatedAt: -1 }).exec();
  }

  async findById(id: string): Promise<MapDocument | null> {
    return MapModel.findById(id).exec();
  }

  async create(ownerId: string, input: CreateMapInput): Promise<MapDocument> {
    return MapModel.create({
      ownerId: new mongoose.Types.ObjectId(ownerId),
      ...input,
      version: 1,
    });
  }

  async updateById(id: string, input: UpdateMapInput): Promise<MapDocument | null> {
    return MapModel.findByIdAndUpdate(
      id,
      { $set: input, $inc: { version: 1 } },
      { new: true, runValidators: true },
    ).exec();
  }

  async deleteById(id: string): Promise<MapDocument | null> {
    return MapModel.findByIdAndDelete(id).exec();
  }
}

export const mapRepository = new MapRepository();
