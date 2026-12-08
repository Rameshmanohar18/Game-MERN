import type { AuthResponseDTO, UserDTO } from '@battle-simulator/game-contracts';
import type { LoginInput, RegisterInput } from '@battle-simulator/validation';
import bcrypt from 'bcryptjs';
import { Errors } from '../../shared/errors/AppError.js';
import { toUserDTO } from '../users/user.model.js';
import { userRepository } from '../users/user.repository.js';
import { authRepository } from './auth.repository.js';
import {
  hashToken,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from './token.service.js';

const BCRYPT_ROUNDS = 10;

export interface AuthSessionResult {
  auth: AuthResponseDTO;
  refreshToken: string;
}

export class AuthService {
  async register(input: RegisterInput): Promise<AuthSessionResult> {
    const existingEmail = await userRepository.findByEmail(input.email);
    if (existingEmail) {
      throw Errors.conflict('An account with this email already exists');
    }

    const existingUsername = await userRepository.findByUsername(input.username);
    if (existingUsername) {
      throw Errors.conflict('Username is already taken');
    }

    const passwordHash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);
    const user = await userRepository.create({
      username: input.username,
      email: input.email,
      passwordHash,
      role: 'player',
    });

    const userDto = toUserDTO(user);
    const accessToken = signAccessToken({ id: userDto.id, email: userDto.email, role: userDto.role });
    const refresh = signRefreshToken(userDto.id);

    await authRepository.saveRefreshToken({
      userId: userDto.id,
      tokenHash: refresh.tokenHash,
      expiresAt: refresh.expiresAt,
    });

    return {
      auth: { user: userDto, accessToken },
      refreshToken: refresh.token,
    };
  }

  async login(input: LoginInput): Promise<AuthSessionResult> {
    const user = await userRepository.findByEmail(input.email);
    if (!user) {
      throw Errors.unauthorized('Invalid email or password');
    }
    if (user.status === 'suspended') {
      throw Errors.forbidden('Account is suspended');
    }

    const passwordValid = await bcrypt.compare(input.password, user.passwordHash);
    if (!passwordValid) {
      throw Errors.unauthorized('Invalid email or password');
    }

    const userDto = toUserDTO(user);
    const accessToken = signAccessToken({ id: userDto.id, email: userDto.email, role: userDto.role });
    const refresh = signRefreshToken(userDto.id);

    await authRepository.saveRefreshToken({
      userId: userDto.id,
      tokenHash: refresh.tokenHash,
      expiresAt: refresh.expiresAt,
    });

    return {
      auth: { user: userDto, accessToken },
      refreshToken: refresh.token,
    };
  }

  async refreshSession(rawRefreshToken: string): Promise<AuthSessionResult> {
    let payload;
    try {
      payload = verifyRefreshToken(rawRefreshToken);
    } catch {
      throw Errors.unauthorized('Invalid or expired refresh token');
    }

    const currentHash = hashToken(rawRefreshToken);
    const storedToken = await authRepository.findByTokenHash(currentHash);

    if (!storedToken) {
      throw Errors.unauthorized('Refresh token not recognized');
    }

    if (storedToken.revokedAt) {
      // Reuse detection: revoke every active session for this user
      await authRepository.revokeAllForUser(storedToken.userId.toString());
      throw Errors.unauthorized('Refresh token has been revoked');
    }

    if (storedToken.expiresAt.getTime() <= Date.now()) {
      throw Errors.unauthorized('Refresh token has expired');
    }

    const user = await userRepository.findById(payload.sub);
    if (!user || user.status === 'suspended') {
      throw Errors.unauthorized('Account is unavailable');
    }

    const userDto = toUserDTO(user);
    const nextRefresh = signRefreshToken(userDto.id);
    await authRepository.revokeToken(currentHash, nextRefresh.tokenHash);
    await authRepository.saveRefreshToken({
      userId: userDto.id,
      tokenHash: nextRefresh.tokenHash,
      expiresAt: nextRefresh.expiresAt,
    });

    const accessToken = signAccessToken({ id: userDto.id, email: userDto.email, role: userDto.role });
    return {
      auth: { user: userDto, accessToken },
      refreshToken: nextRefresh.token,
    };
  }

  async logout(rawRefreshToken?: string): Promise<void> {
    if (!rawRefreshToken) return;
    const tokenHash = hashToken(rawRefreshToken);
    await authRepository.revokeToken(tokenHash);
  }

  async getCurrentUser(userId: string): Promise<UserDTO> {
    const user = await userRepository.findById(userId);
    if (!user) throw Errors.notFound('User not found');
    return toUserDTO(user);
  }
}

export const authService = new AuthService();
