import { z } from 'zod';

export const updateProfileSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3)
      .max(24)
      .regex(/^[a-zA-Z0-9_-]+$/)
      .optional(),
    avatar: z.string().trim().url('Avatar must be a valid URL').max(512).optional(),
    preferences: z
      .object({
        soundEnabled: z.boolean().optional(),
        musicEnabled: z.boolean().optional(),
        preferredTeam: z.enum(['red', 'blue']).optional(),
      })
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one profile field must be provided',
  });

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
