import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Camera } from '../core/Camera';
import { AuthPage } from '../pages/AuthPage';
import { rootReducer } from '../state/rootReducer';
import { setSelectedTeam, setSpeed } from '../state/slices/gameSlice';

describe('Frontend Core & Modules', () => {
  it('converts screen coordinates to world coordinates in Camera', () => {
    const cam = new Camera();
    cam.pan(100, 50);
    cam.setZoom(2);
    expect(cam.screenToWorld(300, 150)).toEqual({ x: 100, y: 50 });
  });

  it('updates Redux game UI settings without simulation entities', () => {
    const store = configureStore({ reducer: rootReducer });
    store.dispatch(setSelectedTeam('blue'));
    store.dispatch(setSpeed(2));

    expect(store.getState().game.selectedTeam).toBe('blue');
    expect(store.getState().game.speed).toBe(2);
  });

  it('validates registration form in AuthPage using shared Zod schemas', async () => {
    const store = configureStore({ reducer: rootReducer });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <AuthPage />
        </MemoryRouter>
      </Provider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));
    fireEvent.change(screen.getByPlaceholderText('commander_01'), {
      target: { value: 'ab' },
    });
    const submitButtons = screen.getAllByRole('button', { name: 'Create Account' });
    fireEvent.click(submitButtons[submitButtons.length - 1]);

    expect(await screen.findByText(/at least 3 characters/i)).toBeInTheDocument();
  });
});
