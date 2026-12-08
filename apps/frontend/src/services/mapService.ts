import type { MapDTO } from '@battle-simulator/game-contracts';
import type { CreateMapInput, UpdateMapInput } from '@battle-simulator/validation';
import { apiRequest } from './apiClient';

export const mapService = {
  list(): Promise<{ maps: MapDTO[] }> {
    return apiRequest<{ maps: MapDTO[] }>('/maps');
  },

  getById(id: string): Promise<{ map: MapDTO }> {
    return apiRequest<{ map: MapDTO }>(`/maps/${id}`);
  },

  create(input: CreateMapInput): Promise<{ map: MapDTO }> {
    return apiRequest<{ map: MapDTO }>('/maps', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },

  update(id: string, input: UpdateMapInput): Promise<{ map: MapDTO }> {
    return apiRequest<{ map: MapDTO }>(`/maps/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(input),
    });
  },

  remove(id: string): Promise<{ deleted: boolean }> {
    return apiRequest<{ deleted: boolean }>(`/maps/${id}`, {
      method: 'DELETE',
    });
  },

  duplicate(id: string): Promise<{ map: MapDTO }> {
    return apiRequest<{ map: MapDTO }>(`/maps/${id}/duplicate`, {
      method: 'POST',
    });
  },
};
