import type { UserDTO } from '@battle-simulator/game-contracts';
import type { LoginInput, RegisterInput, UpdateProfileInput } from '@battle-simulator/validation';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { ApiClientError, setApiAccessToken } from '../../services/apiClient';
import { authService } from '../../services/authService';
import { userService } from '../../services/userService';

interface AuthState {
  user: UserDTO | null;
  accessToken: string | null;
  initialized: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  initialized: false,
  loading: false,
  error: null,
};

function extractError(err: unknown): string {
  if (err instanceof ApiClientError) return err.message;
  if (err instanceof Error) return err.message;
  return 'Authentication error';
}

export const hydrateSession = createAsyncThunk('auth/hydrate', async () => {
  try {
    const res = await authService.refresh();
    setApiAccessToken(res.accessToken);
    return res;
  } catch {
    setApiAccessToken(null);
    return null;
  }
});

export const loginUser = createAsyncThunk(
  'auth/login',
  async (input: LoginInput, { rejectWithValue }) => {
    try {
      const res = await authService.login(input);
      setApiAccessToken(res.accessToken);
      return res;
    } catch (err) {
      return rejectWithValue(extractError(err));
    }
  },
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (input: RegisterInput, { rejectWithValue }) => {
    try {
      const res = await authService.register(input);
      setApiAccessToken(res.accessToken);
      return res;
    } catch (err) {
      return rejectWithValue(extractError(err));
    }
  },
);

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  try {
    await authService.logout();
  } finally {
    setApiAccessToken(null);
  }
});

export const updateMyProfile = createAsyncThunk(
  'auth/updateProfile',
  async (input: UpdateProfileInput, { rejectWithValue }) => {
    try {
      const res = await userService.updateMe(input);
      return res.user;
    } catch (err) {
      return rejectWithValue(extractError(err));
    }
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSessionToken(state, action: { payload: string | null }) {
      state.accessToken = action.payload;
      if (!action.payload) {
        state.user = null;
      }
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateSession.fulfilled, (state, action) => {
        state.initialized = true;
        state.user = action.payload?.user ?? null;
        state.accessToken = action.payload?.accessToken ?? null;
      })
      .addCase(hydrateSession.rejected, (state) => {
        state.initialized = true;
        state.user = null;
        state.accessToken = null;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) ?? 'Login failed';
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) ?? 'Registration failed';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
      })
      .addCase(updateMyProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateMyProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(updateMyProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) ?? 'Profile update failed';
      });
  },
});

export const { setSessionToken, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
