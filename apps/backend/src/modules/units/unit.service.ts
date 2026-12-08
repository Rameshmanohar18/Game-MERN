import { UNIT_CATEGORIES } from '@battle-simulator/game-config';
import type { UnitCategory, UnitDTO } from '@battle-simulator/game-contracts';
import type { CreateUnitInput, UpdateUnitInput } from '@battle-simulator/validation';
import { getCache } from '../../infrastructure/cache/RedisCache.js';
import { Errors } from '../../shared/errors/AppError.js';
import { toUnitDTO } from './unit.model.js';
import { unitRepository } from './unit.repository.js';

const UNITS_CACHE_KEY = 'units:catalog:enabled';

export class UnitService {
  async listUnits(options: {
    category?: string;
    includeDisabled?: boolean;
  }): Promise<UnitDTO[]> {
    const category =
      options.category && UNIT_CATEGORIES.includes(options.category as UnitCategory)
        ? (options.category as UnitCategory)
        : undefined;

    if (options.category && !category) {
      throw Errors.badRequest(`Invalid unit category "${options.category}"`);
    }

    if (!category && !options.includeDisabled) {
      const cached = await getCache().get(UNITS_CACHE_KEY);
      if (cached) {
        return JSON.parse(cached) as UnitDTO[];
      }
    }

    const docs = await unitRepository.findAll({
      category,
      enabled: options.includeDisabled ? undefined : true,
    });
    const dtos = docs.map(toUnitDTO);

    if (!category && !options.includeDisabled) {
      await getCache().set(UNITS_CACHE_KEY, JSON.stringify(dtos), 60);
    }

    return dtos;
  }

  async getUnitByType(type: string): Promise<UnitDTO> {
    const doc = await unitRepository.findByType(type);
    if (!doc) {
      throw Errors.notFound(`Unit "${type}" not found`);
    }
    return toUnitDTO(doc);
  }

  getCategories(): readonly UnitCategory[] {
    return UNIT_CATEGORIES;
  }

  async createUnit(input: CreateUnitInput): Promise<UnitDTO> {
    const existing = await unitRepository.findByType(input.type);
    if (existing) {
      throw Errors.conflict(`Unit type "${input.type}" already exists`);
    }
    const created = await unitRepository.create(input);
    await getCache().del(UNITS_CACHE_KEY);
    return toUnitDTO(created);
  }

  async updateUnit(id: string, input: UpdateUnitInput): Promise<UnitDTO> {
    const updated = await unitRepository.updateById(id, input);
    if (!updated) {
      throw Errors.notFound('Unit not found');
    }
    await getCache().del(UNITS_CACHE_KEY);
    return toUnitDTO(updated);
  }

  async updateUnitStatus(id: string, enabled: boolean): Promise<UnitDTO> {
    const updated = await unitRepository.updateStatus(id, enabled);
    if (!updated) {
      throw Errors.notFound('Unit not found');
    }
    await getCache().del(UNITS_CACHE_KEY);
    return toUnitDTO(updated);
  }
}

export const unitService = new UnitService();
