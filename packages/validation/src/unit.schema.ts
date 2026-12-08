import { z } from 'zod';

export const unitCategorySchema = z.enum(['army', 'animals', 'mythical', 'terrain']);

export const unitStatsSchema = z.object({
  health: z.number().positive().max(10000),
  damage: z.number().min(0).max(5000),
  attackRange: z.number().min(0).max(2000),
  attackSpeed: z.number().min(0).max(20),
  movementSpeed: z.number().min(0).max(1000),
  armor: z.number().min(0).max(500),
});

export const unitAbilitySchema = z.object({
  name: z.string().trim().min(1).max(60),
  cooldown: z.number().positive().max(300),
  damage: z.number().min(0).max(5000).optional(),
  range: z.number().min(0).max(2000).optional(),
});

export const unitAssetSchema = z.object({
  spriteUrl: z.string().trim().min(1).max(512),
  animationUrl: z.string().trim().min(1).max(512).optional(),
});

export const createUnitSchema = z.object({
  type: z
    .string()
    .trim()
    .min(2)
    .max(40)
    .regex(/^[a-z0-9_]+$/, 'Unit type must be lowercase alphanumeric with underscores'),
  name: z.string().trim().min(2).max(60),
  category: unitCategorySchema,
  stats: unitStatsSchema,
  abilities: z.array(unitAbilitySchema).max(10).default([]),
  asset: unitAssetSchema,
  enabled: z.boolean().default(true),
});

export const updateUnitSchema = createUnitSchema
  .omit({ type: true })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

export const updateUnitStatusSchema = z.object({
  enabled: z.boolean(),
});

export type CreateUnitInput = z.infer<typeof createUnitSchema>;
export type UpdateUnitInput = z.infer<typeof updateUnitSchema>;
export type UpdateUnitStatusInput = z.infer<typeof updateUnitStatusSchema>;
