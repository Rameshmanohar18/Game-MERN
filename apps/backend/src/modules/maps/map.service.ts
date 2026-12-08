import type { MapDTO, MapDimensionsDTO, TerrainTileDTO, UserRole } from '@battle-simulator/game-contracts';
import type { CreateMapInput, UpdateMapInput } from '@battle-simulator/validation';
import { Errors } from '../../shared/errors/AppError.js';
import { toMapDTO } from './map.model.js';
import { mapRepository } from './map.repository.js';

function assertTerrainFitsDimensions(
  dimensions: MapDimensionsDTO,
  terrain: readonly TerrainTileDTO[],
): void {
  for (const tile of terrain) {
    if (tile.x + tile.width > dimensions.width || tile.y + tile.height > dimensions.height) {
      throw Errors.badRequest('Terrain tile extends outside map dimensions');
    }
  }
}

export class MapService {
  async listMaps(userId?: string): Promise<MapDTO[]> {
    const docs = await mapRepository.findAccessible(userId);
    return docs.map(toMapDTO);
  }

  async createMap(ownerId: string, input: CreateMapInput): Promise<MapDTO> {
    assertTerrainFitsDimensions(input.dimensions, input.terrain);
    const created = await mapRepository.create(ownerId, input);
    return toMapDTO(created);
  }

  async getMap(id: string, requester?: { id: string; role: UserRole }): Promise<MapDTO> {
    const doc = await mapRepository.findById(id);
    if (!doc) {
      throw Errors.notFound('Map not found');
    }

    const isOwner = requester && doc.ownerId.toString() === requester.id;
    const isAdmin = requester?.role === 'admin';
    if (doc.visibility === 'private' && !isOwner && !isAdmin) {
      throw Errors.forbidden('You do not have access to this private map');
    }

    return toMapDTO(doc);
  }

  async updateMap(
    id: string,
    requester: { id: string; role: UserRole },
    input: UpdateMapInput,
  ): Promise<MapDTO> {
    const existing = await mapRepository.findById(id);
    if (!existing) {
      throw Errors.notFound('Map not found');
    }
    if (existing.ownerId.toString() !== requester.id && requester.role !== 'admin') {
      throw Errors.forbidden('You can only edit your own maps');
    }

    const nextDimensions = input.dimensions ?? existing.dimensions;
    const nextTerrain = input.terrain ?? existing.terrain;
    assertTerrainFitsDimensions(nextDimensions, nextTerrain);

    const updated = await mapRepository.updateById(id, input);
    if (!updated) {
      throw Errors.notFound('Map not found');
    }
    return toMapDTO(updated);
  }

  async deleteMap(id: string, requester: { id: string; role: UserRole }): Promise<void> {
    const existing = await mapRepository.findById(id);
    if (!existing) {
      throw Errors.notFound('Map not found');
    }
    if (existing.ownerId.toString() !== requester.id && requester.role !== 'admin') {
      throw Errors.forbidden('You can only delete your own maps');
    }

    await mapRepository.deleteById(id);
  }

  async duplicateMap(id: string, requester: { id: string; role: UserRole }): Promise<MapDTO> {
    const source = await this.getMap(id, requester);
    const copy = await mapRepository.create(requester.id, {
      name: `${source.name} (Copy)`,
      dimensions: source.dimensions,
      terrain: source.terrain,
      visibility: 'private',
    });
    return toMapDTO(copy);
  }
}

export const mapService = new MapService();
