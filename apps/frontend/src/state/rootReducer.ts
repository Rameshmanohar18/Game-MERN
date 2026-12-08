import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import gameReducer from './slices/gameSlice';
import mapReducer from './slices/mapSlice';
import unitsReducer from './slices/unitsSlice';

export const rootReducer = combineReducers({
  auth: authReducer,
  units: unitsReducer,
  maps: mapReducer,
  game: gameReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
