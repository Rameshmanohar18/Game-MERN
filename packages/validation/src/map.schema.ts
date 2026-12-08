import {
  MAX_MAP_DIMENSION,
  MAX_TERRAIN_TILES,
  MIN_MAP_DIMENSION,
} from '@battle-simulator/game-config';
import { z } from 'zod';

export const terrainTypeSchema = z.enum([
  'grass',
  'water',
  'stone',
  'wall',
  'forest',
  'bridge',
]);

export const terrainTileSchema = z.object({
  type: terrainTypeSchema,
  x: z.number().min(0).max(MAX_MAP_DIMENSION),
  y: z.number().min(0).max(MAX_MAP_DIMENSION),
  width: z.number().positive().max(MAX_MAP_DIMENSION),
  height: z.number().positive().max(MAX_MAP_DIMENSION),
  blocksMovement: z.boolean(),
});

export const mapDimensionsSchema = z.object({
  width: z.number().int().min(MIN_MAP_DIMENSION).max(MAX_MAP_DIMENSION),
  height: z.number().int().min(MIN_MAP_DIMENSION).max(MAX_MAP_DIMENSION),
});

export const createMapSchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    dimensions: mapDimensionsSchema,
    terrain: z.array(terrainTileSchema).max(MAX_TERRAIN_TILES).default([]),
    visibility: z.enum(['private', 'public']).default('private'),
  })
  .superRefine((data, ctx) => {
    data.terrain.forEach((tile, index) => {
      if (tile.x + tile.width > data.dimensions.width || tile.y + tile.height > data.dimensions.height) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['terrain', index],
          message: 'Terrain tile extends outside map dimensions',
        });
      }
    });
  });

export const updateMapSchema = z
  .object({
    name: z.string().trim().min(2).max(80).optional(),
    dimensions: mapDimensionsSchema.optional(),
    terrain: z.array(terrainTileSchema).max(MAX_TERRAIN_TILES).optional(),
    visibility: z.enum(['private', 'public']).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one map field must be provided',
  });

export type CreateMapInput = z.infer<typeof createMapSchema>;
export type UpdateMapInput = z.infer<typeof updateMapSchema>;
