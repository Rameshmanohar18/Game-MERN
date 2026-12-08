import type { Team } from '@battle-simulator/game-contracts';
import { createSlice } from '@reduxjs/toolkit';

export type SandboxTool = 'place' | 'erase';

interface GameUIState {
  selectedTeam: Team;
  tool: SandboxTool;
  paused: boolean;
  speed: number;
  unitCount: number;
  tick: number;
  fps: number;
}

const initialState: GameUIState = {
  selectedTeam: 'red',
  tool: 'place',
  paused: true,
  speed: 1,
  unitCount: 0,
  tick: 0,
  fps: 0,
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setSelectedTeam(state, action: { payload: Team }) {
      state.selectedTeam = action.payload;
    },
    setSandboxTool(state, action: { payload: SandboxTool }) {
      state.tool = action.payload;
    },
    setPaused(state, action: { payload: boolean }) {
      state.paused = action.payload;
    },
    setSpeed(state, action: { payload: number }) {
      state.speed = action.payload;
    },
    syncEngineMetrics(state, action: { payload: { unitCount: number; tick: number; fps: number } }) {
      state.unitCount = action.payload.unitCount;
      state.tick = action.payload.tick;
      state.fps = action.payload.fps;
    },
  },
});

export const { setSelectedTeam, setSandboxTool, setPaused, setSpeed, syncEngineMetrics } =
  gameSlice.actions;
export default gameSlice.reducer;
