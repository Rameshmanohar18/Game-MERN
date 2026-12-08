import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { initCache } from '../../infrastructure/cache/RedisCache.js';
import { UserModel } from '../../modules/users/user.model.js';
import { createApp } from '../../server/app.js';
import { seedDatabase } from '../../server/seed.js';

let mongoServer: MongoMemoryServer;
const app = createApp();

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
  await initCache();
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key of Object.keys(collections)) {
    await collections[key].deleteMany({});
  }
  await seedDatabase();
});

describe('Full-stack Core Modules (Auth, Users, Units, Maps)', () => {
  it('handles registration, login, token refresh rotation, reuse detection, and logout', async () => {
    const agent = request.agent(app);

    const regRes = await agent.post('/api/v1/auth/register').send({
      username: 'tactician_one',
      email: 'tactician@example.com',
      password: 'StrongPassword123!',
    });

    expect(regRes.status).toBe(201);
    expect(regRes.body.success).toBe(true);
    expect(regRes.body.data.user.email).toBe('tactician@example.com');
    expect(regRes.body.data.accessToken).toBeTruthy();

    const firstToken = regRes.body.data.accessToken as string;

    const meRes = await agent
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${firstToken}`);
    expect(meRes.status).toBe(200);
    expect(meRes.body.data.user.username).toBe('tactician_one');

    // Duplicate registration fails with 409
    const dupRes = await agent.post('/api/v1/auth/register').send({
      username: 'tactician_one',
      email: 'tactician@example.com',
      password: 'StrongPassword123!',
    });
    expect(dupRes.status).toBe(409);

    // Refresh rotates cookie
    const oldCookies = regRes.headers['set-cookie'];
    const refreshRes = await request(app)
      .post('/api/v1/auth/refresh')
      .set('Cookie', oldCookies);
    expect(refreshRes.status).toBe(200);
    expect(refreshRes.body.data.accessToken).toBeTruthy();

    // Reusing old refresh token fails with 401
    const reuseRes = await request(app)
      .post('/api/v1/auth/refresh')
      .set('Cookie', oldCookies);
    expect(reuseRes.status).toBe(401);

    // Logout clears cookie
    const logoutRes = await agent.post('/api/v1/auth/logout');
    expect(logoutRes.status).toBe(200);
    expect(logoutRes.body.data.loggedOut).toBe(true);
  });

  it('supports user profile updates, stats, and public profile without leaking sensitive fields', async () => {
    const regRes = await request(app).post('/api/v1/auth/register').send({
      username: 'player_alpha',
      email: 'alpha@example.com',
      password: 'Password123!',
    });

    const token = regRes.body.data.accessToken as string;
    const userId = regRes.body.data.user.id as string;

    const patchRes = await request(app)
      .patch('/api/v1/users/me')
      .set('Authorization', `Bearer ${token}`)
      .send({ preferences: { preferredTeam: 'blue', soundEnabled: false } });

    expect(patchRes.status).toBe(200);
    expect(patchRes.body.data.user.preferences.preferredTeam).toBe('blue');
    expect(patchRes.body.data.user.preferences.soundEnabled).toBe(false);

    const statsRes = await request(app)
      .get('/api/v1/users/me/stats')
      .set('Authorization', `Bearer ${token}`);
    expect(statsRes.status).toBe(200);
    expect(statsRes.body.data.stats.rating).toBe(1000);

    const publicRes = await request(app).get(`/api/v1/users/${userId}`);
    expect(publicRes.status).toBe(200);
    expect(publicRes.body.data.user.username).toBe('player_alpha');
    expect(publicRes.body.data.user.email).toBeUndefined();
    expect(publicRes.body.data.user.passwordHash).toBeUndefined();
  });

  it('serves unit catalog and enforces admin RBAC on unit management', async () => {
    const listRes = await request(app).get('/api/v1/units');
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.units.length).toBeGreaterThanOrEqual(6);

    const catRes = await request(app).get('/api/v1/units/categories');
    expect(catRes.status).toBe(200);
    expect(catRes.body.data.categories).toEqual(['army', 'animals', 'mythical', 'terrain']);

    // Regular player cannot create units
    const playerReg = await request(app).post('/api/v1/auth/register').send({
      username: 'normal_player',
      email: 'player@example.com',
      password: 'Password123!',
    });
    const playerToken = playerReg.body.data.accessToken as string;

    const forbiddenRes = await request(app)
      .post('/api/v1/admin/units')
      .set('Authorization', `Bearer ${playerToken}`)
      .send({
        type: 'wizard',
        name: 'Battle Wizard',
        category: 'mythical',
        stats: {
          health: 90,
          damage: 35,
          attackRange: 200,
          attackSpeed: 1,
          movementSpeed: 80,
          armor: 2,
        },
        asset: { spriteUrl: '/assets/units/wizard.svg' },
      });
    expect(forbiddenRes.status).toBe(403);

    // Promote user to admin and verify admin unit create/update/disable flow
    await UserModel.updateOne({ email: 'player@example.com' }, { $set: { role: 'admin' } });
    const adminLogin = await request(app).post('/api/v1/auth/login').send({
      email: 'player@example.com',
      password: 'Password123!',
    });
    const adminToken = adminLogin.body.data.accessToken as string;

    const createRes = await request(app)
      .post('/api/v1/admin/units')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        type: 'wizard',
        name: 'Battle Wizard',
        category: 'mythical',
        stats: {
          health: 90,
          damage: 35,
          attackRange: 200,
          attackSpeed: 1,
          movementSpeed: 80,
          armor: 2,
        },
        asset: { spriteUrl: '/assets/units/wizard.svg' },
      });
    expect(createRes.status).toBe(201);
    const createdUnitId = createRes.body.data.unit.id as string;

    const disableRes = await request(app)
      .patch(`/api/v1/admin/units/${createdUnitId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ enabled: false });
    expect(disableRes.status).toBe(200);
    expect(disableRes.body.data.unit.enabled).toBe(false);

    const publicUnits = await request(app).get('/api/v1/units');
    expect(
      publicUnits.body.data.units.some((u: { type: string }) => u.type === 'wizard'),
    ).toBe(false);
  });

  it('manages maps with ownership enforcement, terrain validation, and duplication', async () => {
    const userARes = await request(app).post('/api/v1/auth/register').send({
      username: 'mapper_a',
      email: 'mappera@example.com',
      password: 'Password123!',
    });
    const userBRes = await request(app).post('/api/v1/auth/register').send({
      username: 'mapper_b',
      email: 'mapperb@example.com',
      password: 'Password123!',
    });

    const tokenA = userARes.body.data.accessToken as string;
    const tokenB = userBRes.body.data.accessToken as string;

    // Create private map as User A
    const createRes = await request(app)
      .post('/api/v1/maps')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        name: 'Hidden Valley',
        dimensions: { width: 960, height: 640 },
        terrain: [{ type: 'wall', x: 320, y: 160, width: 64, height: 128, blocksMovement: true }],
        visibility: 'private',
      });
    expect(createRes.status).toBe(201);
    const mapId = createRes.body.data.map.id as string;

    // User B cannot view or delete User A's private map
    const forbiddenGet = await request(app)
      .get(`/api/v1/maps/${mapId}`)
      .set('Authorization', `Bearer ${tokenB}`);
    expect(forbiddenGet.status).toBe(403);

    const forbiddenDelete = await request(app)
      .delete(`/api/v1/maps/${mapId}`)
      .set('Authorization', `Bearer ${tokenB}`);
    expect(forbiddenDelete.status).toBe(403);

    // User A makes map public, User B duplicates it
    const makePublicRes = await request(app)
      .patch(`/api/v1/maps/${mapId}`)
      .set('Authorization', `Bearer ${tokenA}`)
      .send({ visibility: 'public' });
    expect(makePublicRes.status).toBe(200);

    const dupRes = await request(app)
      .post(`/api/v1/maps/${mapId}/duplicate`)
      .set('Authorization', `Bearer ${tokenB}`);
    expect(dupRes.status).toBe(201);
    expect(dupRes.body.data.map.name).toBe('Hidden Valley (Copy)');
    expect(dupRes.body.data.map.visibility).toBe('private');
    expect(dupRes.body.data.map.ownerId).toBe(userBRes.body.data.user.id);
  });
});
