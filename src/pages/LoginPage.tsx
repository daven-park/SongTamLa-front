import type { FormEvent } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setMessage('Auth API is not wired yet — this is a placeholder.');
    setTimeout(() => setBusy(false), 600);
  };

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white px-8 py-10 shadow-sm">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Login</p>
        <h1 className="text-2xl font-semibold text-slate-900">Access your workspace</h1>
        <p className="mt-2 text-sm text-slate-500">
          Authentication endpoints are not available yet; this screen is a skeleton for future wiring.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="user@songtamla.com"
            className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="flex w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-50"
        >
          {busy ? 'Signing in…' : 'Sign in'}
        </button>

        {message && <p className="text-xs text-slate-500">{message}</p>}
      </form>

      <p className="mt-6 text-center text-xs text-slate-500">
        Need an account?{' '}
        <Link to="/signup" className="text-accent hover:text-accentAlt">
          Go to sign up
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
