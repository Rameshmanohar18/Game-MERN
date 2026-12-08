import { useEffect } from 'react';
import { useAppDispatch } from '../state/hooks';
import { hydrateSession } from '../state/slices/authSlice';
import { AppRouter } from './Router';

export function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    void dispatch(hydrateSession());
  }, [dispatch]);

  return <AppRouter />;
}

export default App;
