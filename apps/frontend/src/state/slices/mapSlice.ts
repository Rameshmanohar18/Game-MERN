import type { MapDTO } from '@battle-simulator/game-contracts';
import type { CreateMapInput, UpdateMapInput } from '@battle-simulator/validation';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { ApiClientError } from '../../services/apiClient';
import { mapService } from '../../services/mapService';

interface MapState {
  items: MapDTO[];
  activeMapId: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: MapState = {
  items: [],
  activeMapId: null,
  loading: false,
  error: null,
};

export const fetchMaps = createAsyncThunk('maps/fetch', async (_, { rejectWithValue }) => {
  try {
    const res = await mapService.list();
    return res.maps;
  } catch (err) {
    return rejectWithValue(err instanceof ApiClientError ? err.message : 'Failed to load maps');
  }
});

export const createMap = createAsyncThunk(
  'maps/create',
  async (input: CreateMapInput, { rejectWithValue }) => {
    try {
      const res = await mapService.create(input);
      return res.map;
    } catch (err) {
      return rejectWithValue(err instanceof ApiClientError ? err.message : 'Failed to create map');
    }
  },
);

export const updateMap = createAsyncThunk(
  'maps/update',
  async (params: { id: string; input: UpdateMapInput }, { rejectWithValue }) => {
    try {
      const res = await mapService.update(params.id, params.input);
      return res.map;
    } catch (err) {
      return rejectWithValue(err instanceof ApiClientError ? err.message : 'Failed to update map');
    }
  },
);

export const deleteMap = createAsyncThunk(
  'maps/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await mapService.remove(id);
      return id;
    } catch (err) {
      return rejectWithValue(err instanceof ApiClientError ? err.message : 'Failed to delete map');
    }
  },
);

export const duplicateMap = createAsyncThunk(
  'maps/duplicate',
  async (id: string, { rejectWithValue }) => {
    try {
      const res = await mapService.duplicate(id);
      return res.map;
    } catch (err) {
      return rejectWithValue(
        err instanceof ApiClientError ? err.message : 'Failed to duplicate map',
      );
    }
  },
);

const mapSlice = createSlice({
  name: 'maps',
  initialState,
  reducers: {
    setActiveMapId(state, action: { payload: string | null }) {
      state.activeMapId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMaps.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMaps.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        if (!state.activeMapId && action.payload.length > 0) {
          state.activeMapId = action.payload[0].id;
        }
      })
      .addCase(fetchMaps.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) ?? 'Failed to fetch maps';
      })
      .addCase(createMap.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.activeMapId = action.payload.id;
      })
      .addCase(updateMap.fulfilled, (state, action) => {
        const idx = state.items.findIndex((m) => m.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteMap.fulfilled, (state, action) => {
        state.items = state.items.filter((m) => m.id !== action.payload);
        if (state.activeMapId === action.payload) {
          state.activeMapId = state.items[0]?.id ?? null;
        }
      })
      .addCase(duplicateMap.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      });
  },
});

export const { setActiveMapId } = mapSlice.actions;
export default mapSlice.reducer;
