import type { UnitCategory, UnitDTO } from '@battle-simulator/game-contracts';
import type { CreateUnitInput } from '@battle-simulator/validation';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { ApiClientError } from '../../services/apiClient';
import { unitService } from '../../services/unitService';

interface UnitsState {
  items: UnitDTO[];
  categories: UnitCategory[];
  selectedCategory: UnitCategory | 'all';
  selectedUnitType: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: UnitsState = {
  items: [],
  categories: ['army', 'animals', 'mythical', 'terrain'],
  selectedCategory: 'all',
  selectedUnitType: null,
  loading: false,
  error: null,
};

export const fetchUnits = createAsyncThunk(
  'units/fetch',
  async (params: { includeDisabled?: boolean } | undefined, { rejectWithValue }) => {
    try {
      const [unitsRes, catsRes] = await Promise.all([
        unitService.list(params),
        unitService.listCategories(),
      ]);
      return { units: unitsRes.units, categories: catsRes.categories };
    } catch (err) {
      return rejectWithValue(
        err instanceof ApiClientError ? err.message : 'Failed to load units',
      );
    }
  },
);

export const createAdminUnit = createAsyncThunk(
  'units/createAdmin',
  async (input: CreateUnitInput, { rejectWithValue }) => {
    try {
      const res = await unitService.createUnit(input);
      return res.unit;
    } catch (err) {
      return rejectWithValue(
        err instanceof ApiClientError ? err.message : 'Failed to create unit',
      );
    }
  },
);

export const toggleAdminUnitStatus = createAsyncThunk(
  'units/toggleStatus',
  async (params: { id: string; enabled: boolean }, { rejectWithValue }) => {
    try {
      const res = await unitService.setUnitStatus(params.id, params.enabled);
      return res.unit;
    } catch (err) {
      return rejectWithValue(
        err instanceof ApiClientError ? err.message : 'Failed to update unit status',
      );
    }
  },
);

const unitsSlice = createSlice({
  name: 'units',
  initialState,
  reducers: {
    selectCategory(state, action: { payload: UnitCategory | 'all' }) {
      state.selectedCategory = action.payload;
    },
    selectUnitType(state, action: { payload: string | null }) {
      state.selectedUnitType = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUnits.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUnits.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.units;
        state.categories = action.payload.categories;
        if (!state.selectedUnitType) {
          const firstEnabled = action.payload.units.find((u) => u.enabled);
          state.selectedUnitType = firstEnabled?.type ?? null;
        }
      })
      .addCase(fetchUnits.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) ?? 'Failed to fetch units';
      })
      .addCase(createAdminUnit.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(toggleAdminUnitStatus.fulfilled, (state, action) => {
        const idx = state.items.findIndex((u) => u.id === action.payload.id);
        if (idx !== -1) {
          state.items[idx] = action.payload;
        }
      });
  },
});

export const { selectCategory, selectUnitType } = unitsSlice.actions;
export default unitsSlice.reducer;
