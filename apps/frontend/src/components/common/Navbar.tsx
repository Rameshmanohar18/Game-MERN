import { Link, NavLink } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../state/hooks';
import { logoutUser } from '../../state/slices/authSlice';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-1.5 text-sm font-medium transition ${
    isActive
      ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-500/40'
      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
  }`;

export function Navbar() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((s) => s.auth);

  return (
    <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-white">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-sky-500 text-xs font-black text-slate-950">
              BS
            </span>
            <span>Battle Simulator</span>
          </Link>

          <nav className="flex items-center gap-1.5">
            <NavLink to="/" end className={navLinkClass}>
              Sandbox
            </NavLink>
            <NavLink to="/units" className={navLinkClass}>
              Units
            </NavLink>
            <NavLink to="/maps" className={navLinkClass}>
              Map Studio
            </NavLink>
            {user && (
              <NavLink to="/profile" className={navLinkClass}>
                Profile
              </NavLink>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200">
                {user.username}
                {user.role === 'admin' && (
                  <span className="ml-1.5 rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] text-amber-300">
                    ADMIN
                  </span>
                )}
              </span>
              <button
                type="button"
                onClick={() => void dispatch(logoutUser())}
                className="rounded-md border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="rounded-md bg-sky-500 px-3.5 py-1.5 text-sm font-semibold text-slate-950 hover:bg-sky-400"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
