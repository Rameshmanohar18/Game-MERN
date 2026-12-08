import { updateProfileSchema } from '@battle-simulator/validation';
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../state/hooks';
import { updateMyProfile } from '../state/slices/authSlice';

export function ProfilePage() {
  const dispatch = useAppDispatch();
  const { user, initialized, loading, error } = useAppSelector((s) => s.auth);

  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState('');
  const [preferredTeam, setPreferredTeam] = useState<'red' | 'blue'>('red');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setUsername(user.username);
      setAvatar(user.avatar ?? '');
      setPreferredTeam(user.preferences.preferredTeam);
      setSoundEnabled(user.preferences.soundEnabled);
      setMusicEnabled(user.preferences.musicEnabled);
    }
  }, [user]);

  if (initialized && !user) {
    return <Navigate to="/auth" replace />;
  }

  if (!user) {
    return <div className="p-8 text-center text-sm text-slate-400">Loading profile...</div>;
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(null);
    setFormError(null);

    const payload = {
      username: username.trim(),
      ...(avatar.trim() ? { avatar: avatar.trim() } : {}),
      preferences: {
        preferredTeam,
        soundEnabled,
        musicEnabled,
      },
    };

    const parsed = updateProfileSchema.safeParse(payload);
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? 'Invalid profile values');
      return;
    }

    const action = await dispatch(updateMyProfile(parsed.data));
    if (updateMyProfile.fulfilled.match(action)) {
      setSavedNotice('Profile updated');
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Commander Profile</h1>
        <p className="text-sm text-slate-400">Manage preferences and inspect battle statistics.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="text-xs text-slate-400">Rating</div>
          <div className="mt-1 text-2xl font-bold text-sky-400">{user.stats.rating}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="text-xs text-slate-400">Games Played</div>
          <div className="mt-1 text-2xl font-bold text-white">{user.stats.gamesPlayed}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="text-xs text-slate-400">Wins</div>
          <div className="mt-1 text-2xl font-bold text-emerald-400">{user.stats.wins}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="text-xs text-slate-400">Losses</div>
          <div className="mt-1 text-2xl font-bold text-rose-400">{user.stats.losses}</div>
        </div>
      </div>

      <form
        onSubmit={(e) => void handleSave(e)}
        className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Avatar URL</label>
            <input
              type="url"
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              placeholder="https://example.com/avatar.png"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Preferred Team</label>
            <select
              value={preferredTeam}
              onChange={(e) => setPreferredTeam(e.target.value as 'red' | 'blue')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            >
              <option value="red">Red Team</option>
              <option value="blue">Blue Team</option>
            </select>
          </div>

          <label className="flex items-center gap-2 pt-5 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
              className="h-4 w-4 accent-sky-500"
            />
            Sound Effects Enabled
          </label>

          <label className="flex items-center gap-2 pt-5 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={musicEnabled}
              onChange={(e) => setMusicEnabled(e.target.checked)}
              className="h-4 w-4 accent-sky-500"
            />
            Background Music Enabled
          </label>
        </div>

        {(formError || error) && (
          <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
            {formError ?? error}
          </div>
        )}
        {savedNotice && (
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
            {savedNotice}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-sky-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Save Preferences'}
        </button>
      </form>
    </div>
  );
}
