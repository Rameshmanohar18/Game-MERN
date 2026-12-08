import { DEFAULT_MAPS, DEFAULT_UNITS } from '@battle-simulator/game-config';
import bcrypt from 'bcryptjs';
import { MapModel } from '../modules/maps/map.model.js';
import { UnitModel } from '../modules/units/unit.model.js';
import { UserModel } from '../modules/users/user.model.js';
import { connectDatabase, disconnectDatabase } from './database.js';

export async function seedDatabase(): Promise<void> {
  // 1. Ensure a system/admin owner exists for default public maps
  let adminUser = await UserModel.findOne({ email: 'admin@battlesim.local' }).exec();
  if (!adminUser) {
    const passwordHash = await bcrypt.hash('Admin12345!', 10);
    adminUser = await UserModel.create({
      username: 'admin_commander',
      email: 'admin@battlesim.local',
      passwordHash,
      role: 'admin',
      status: 'active',
    });
  }

  // 2. Seed default units if none exist
  for (const unit of DEFAULT_UNITS) {
    await UnitModel.updateOne(
      { type: unit.type },
      { $setOnInsert: unit },
      { upsert: true },
    ).exec();
  }

  // 3. Seed default public maps if none exist
  const existingMapCount = await MapModel.countDocuments().exec();
  if (existingMapCount === 0) {
    await MapModel.insertMany(
      DEFAULT_MAPS.map((preset) => ({
        ...preset,
        ownerId: adminUser!._id,
      })),
    );
  }
}

const isDirectRun =
  process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('/server/seed.ts');

if (isDirectRun) {
  connectDatabase()
    .then(() => seedDatabase())
    .then(() => {
      console.info('Database seeded successfully');
      return disconnectDatabase();
    })
    .catch((err) => {
      console.error('Database seed failed:', err);
      process.exit(1);
    });
}
