import type { UnitCategory } from '@battle-simulator/game-contracts';
import type { CreateUnitInput, UpdateUnitInput } from '@battle-simulator/validation';
import { UnitModel, type UnitDocument } from './unit.model.js';

export class UnitRepository {
  async findAll(filter: { category?: UnitCategory; enabled?: boolean }): Promise<UnitDocument[]> {
    const query: Record<string, unknown> = {};
    if (filter.category) query.category = filter.category;
    if (filter.enabled !== undefined) query.enabled = filter.enabled;
    return UnitModel.find(query).sort({ category: 1, name: 1 }).exec();
  }

  async findByType(type: string): Promise<UnitDocument | null> {
    return UnitModel.findOne({ type: type.toLowerCase() }).exec();
  }

  async findById(id: string): Promise<UnitDocument | null> {
    return UnitModel.findById(id).exec();
  }

  async create(input: CreateUnitInput): Promise<UnitDocument> {
    return UnitModel.create({ ...input, version: 1 });
  }

  async updateById(id: string, input: UpdateUnitInput): Promise<UnitDocument | null> {
    return UnitModel.findByIdAndUpdate(
      id,
      { $set: input, $inc: { version: 1 } },
      { new: true, runValidators: true },
    ).exec();
  }

  async updateStatus(id: string, enabled: boolean): Promise<UnitDocument | null> {
    return UnitModel.findByIdAndUpdate(
      id,
      { $set: { enabled }, $inc: { version: 1 } },
      { new: true },
    ).exec();
  }
}

export const unitRepository = new UnitRepository();
