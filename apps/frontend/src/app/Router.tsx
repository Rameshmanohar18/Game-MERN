import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { AuthPage } from '../pages/AuthPage';
import { GamePage } from '../pages/GamePage';
import { MapsPage } from '../pages/MapsPage';
import { ProfilePage } from '../pages/ProfilePage';
import { UnitsPage } from '../pages/UnitsPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<GamePage />} />
            <Route path="/units" element={<UnitsPage />} />
            <Route path="/maps" element={<MapsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/auth" element={<AuthPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
