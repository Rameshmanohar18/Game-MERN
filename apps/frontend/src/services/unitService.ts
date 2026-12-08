import type { UnitCategory, UnitDTO } from '@battle-simulator/game-contracts';
import type { CreateUnitInput, UpdateUnitInput } from '@battle-simulator/validation';
import { apiRequest } from './apiClient';

export const unitService = {
  list(params?: { category?: UnitCategory; includeDisabled?: boolean }): Promise<{ units: UnitDTO[] }> {
    const query = new URLSearchParams();
    if (params?.category) query.set('category', params.category);
    if (params?.includeDisabled) query.set('includeDisabled', 'true');
    const qs = query.toString();
    return apiRequest<{ units: UnitDTO[] }>(`/units${qs ? `?${qs}` : ''}`);
  },

  listCategories(): Promise<{ categories: UnitCategory[] }> {
    return apiRequest<{ categories: UnitCategory[] }>('/units/categories');
  },

  getByType(type: string): Promise<{ unit: UnitDTO }> {
    return apiRequest<{ unit: UnitDTO }>(`/units/${type}`);
  },

  createUnit(input: CreateUnitInput): Promise<{ unit: UnitDTO }> {
    return apiRequest<{ unit: UnitDTO }>('/admin/units', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },

  updateUnit(id: string, input: UpdateUnitInput): Promise<{ unit: UnitDTO }> {
    return apiRequest<{ unit: UnitDTO }>(`/admin/units/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(input),
    });
  },

  setUnitStatus(id: string, enabled: boolean): Promise<{ unit: UnitDTO }> {
    return apiRequest<{ unit: UnitDTO }>(`/admin/units/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ enabled }),
    });
  },
};
